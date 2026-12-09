# -*- coding: utf-8 -*-
"""
SNOWMIKU2027非公式アプリ 15秒ティザー用 柔らかく透明感のあるエレクトロBGM＆SE生成スクリプト
BPM 128 / 8小節 = ちょうど 15.000秒 / 48kHz 16-bit ステレオWAV
耳に刺さる高域・金属倍音を抑え、エレピ・ヴィブラフォン・シルキーな空気感で設計
"""
import math
import os
import wave
import numpy as np

SR = 48000
BPM = 128.0
BEAT = 60.0 / BPM          # 0.46875 s
BAR = BEAT * 4.0           # 1.875 s
DURATION = BAR * 8.0       # 15.000 s
N = int(round(DURATION * SR))

L = np.zeros(N, dtype=np.float64)
R = np.zeros(N, dtype=np.float64)


def midi_to_hz(m):
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def lowpass_1pole(x, cutoff_hz):
    """素直で位相歪みの少ない1次IIRローパス（ベクトル化近似：FFTフィルタで厳密かつ爆速）"""
    freqs = np.fft.rfftfreq(len(x), d=1.0 / SR)
    spec = np.fft.rfft(x)
    # 滑らかな2次バタワース風の減衰カーブ
    atten = 1.0 / np.sqrt(1.0 + (freqs / max(cutoff_hz, 20.0)) ** 4)
    return np.fft.irfft(spec * atten, n=len(x))


def bandpass(x, low_hz, high_hz):
    freqs = np.fft.rfftfreq(len(x), d=1.0 / SR)
    spec = np.fft.rfft(x)
    lp = 1.0 / np.sqrt(1.0 + (freqs / max(high_hz, 20.0)) ** 4)
    hp = 1.0 / np.sqrt(1.0 + (max(low_hz, 20.0) / np.maximum(freqs, 1.0)) ** 4)
    return np.fft.irfft(spec * lp * hp, n=len(x))


def add_stereo(sig_l, sig_r, start_sec):
    idx = int(round(start_sec * SR))
    if idx >= N:
        return
    length = len(sig_l)
    if idx < 0:
        sig_l = sig_l[-idx:]
        sig_r = sig_r[-idx:]
        idx = 0
        length = len(sig_l)
    end = min(N, idx + length)
    L[idx:end] += sig_l[: end - idx]
    R[idx:end] += sig_r[: end - idx]


def add_mono(sig, start_sec, pan=0.0, gain=1.0):
    angle = (pan + 1.0) * 0.25 * math.pi
    add_stereo(sig * (math.cos(angle) * gain), sig * (math.sin(angle) * gain), start_sec)


def env_ad(n, attack_s, decay_s, curve=2.0):
    t = np.arange(n, dtype=np.float64) / SR
    a = np.clip(t / max(attack_s, 1e-5), 0.0, 1.0)
    # 滑らかなコサインアタックでクリック音を完全に防ぐ
    a = 0.5 - 0.5 * np.cos(math.pi * a)
    d = np.exp(-np.maximum(0.0, t - attack_s) / max(decay_s, 1e-5) * curve)
    return a * d


# ---------- 1. ウォーム・エアパッド（柔らかく包み込むコード） ----------
def synth_warm_pad(midis, dur_s, gain=0.22):
    n = int(round(dur_s * SR))
    t = np.arange(n, dtype=np.float64) / SR
    sl = np.zeros(n)
    sr = np.zeros(n)
    fade_in = np.clip(t / 0.16, 0.0, 1.0)
    fade_in = 0.5 - 0.5 * np.cos(math.pi * fade_in)
    fade_out = np.clip((dur_s - t) / 0.30, 0.0, 1.0)
    fade_out = 0.5 - 0.5 * np.cos(math.pi * fade_out)
    env = fade_in * fade_out
    for m in midis:
        f = midi_to_hz(m)
        p1 = 2 * math.pi * f * t
        p2 = 2 * math.pi * (f * 1.0018) * t
        p3 = 2 * math.pi * (f * 0.9982) * t
        # 基音中心の温かく丸い音色（高次倍音は入れない）
        w_l = 0.68 * np.sin(p1) + 0.26 * np.sin(p2) + 0.06 * np.sin(2 * p1)
        w_r = 0.68 * np.sin(p1) + 0.26 * np.sin(p3) + 0.06 * np.sin(2 * p1)
        sl += w_l
        sr += w_r
    norm = gain / max(len(midis), 1)
    return lowpass_1pole(sl * env * norm, 1800.0), lowpass_1pole(sr * env * norm, 1800.0)


chords = [
    (0 * BEAT, 5 * BEAT, [50, 57, 61, 64, 66]),       # Dmaj9 (0.000 - 2.344)
    (5 * BEAT, 5 * BEAT, [52, 59, 61, 64, 68]),       # E6    (2.344 - 4.688)
    (10 * BEAT, 5 * BEAT, [54, 61, 64, 68, 71]),      # F#m11 (4.688 - 7.031)
    (15 * BEAT, 5 * BEAT, [50, 57, 61, 64, 66]),      # Dmaj9 (7.031 - 9.375)
    (20 * BEAT, 5 * BEAT, [52, 59, 64, 68, 71]),      # Eadd9 (9.375 - 11.719)
    (25 * BEAT, 2 * BEAT, [54, 61, 64, 68, 71]),      # F#m11 (11.719 - 12.656)
    (27 * BEAT, 5 * BEAT, [57, 61, 64, 68, 71]),      # Amaj9 (12.656 - 15.000)
]

pad_L = np.zeros(N)
pad_R = np.zeros(N)
for st, du, notes in chords:
    sl, sr = synth_warm_pad(notes, du + 0.25, gain=0.25)
    idx = int(round(st * SR))
    end = min(N, idx + len(sl))
    pad_L[idx:end] += sl[: end - idx]
    pad_R[idx:end] += sr[: end - idx]

# ビート区間に優しいサイドチェイン・ダッキング
duck = np.ones(N)
for b in range(5, 27):
    bs = int(round(b * BEAT * SR))
    dlen = int(0.18 * SR)
    end = min(N, bs + dlen)
    tau = np.arange(end - bs) / SR
    duck[bs:end] *= 1.0 - 0.42 * np.exp(-tau / 0.065)

L += pad_L * duck
R += pad_R * duck


# ---------- 2. 柔らかなエレピ／マリンバ風プラック（1オクターブ下げて耳に優しく） ----------
def synth_soft_pluck(midi, dur_s=0.42, gain=0.14):
    n = int(round(dur_s * SR))
    t = np.arange(n, dtype=np.float64) / SR
    f = midi_to_hz(midi)
    # ローズ・エレピ＆ソフトベルのような丸いトーン（高周波FMなし）
    fund = np.sin(2 * math.pi * f * t)
    h2 = 0.22 * np.sin(2 * math.pi * f * 2.0 * t) * np.exp(-t / 0.09)
    # ごく微かな木琴的な柔らかいタッチ
    soft_tap = 0.06 * np.sin(2 * math.pi * f * 3.0 * t) * np.exp(-t / 0.025)
    env = env_ad(n, 0.008, dur_s * 0.55, curve=2.2)
    return (fund + h2 + soft_tap) * env * gain


# 音域を1オクターブ下げ（MIDI 62-76）、耳障りな高域を避ける
arp_patterns = [
    (0 * BEAT, 5 * BEAT, [62, 66, 69, 73, 69, 66, 64, 69], 0.12),
    (5 * BEAT, 10 * BEAT, [64, 68, 71, 73, 76, 73, 71, 68], 0.14),
    (10 * BEAT, 15 * BEAT, [66, 69, 73, 76, 73, 71, 69, 64], 0.14),
    (15 * BEAT, 20 * BEAT, [62, 66, 69, 73, 76, 73, 69, 66], 0.14),
    (20 * BEAT, 25 * BEAT, [64, 68, 71, 76, 73, 71, 68, 76], 0.15),
]
step = BEAT / 4.0
for st, ed, pat, g in arp_patterns:
    cur = st
    k = 0
    while cur < ed - 0.01:
        m = pat[k % len(pat)]
        vel = 1.0 if (k % 4 == 0) else (0.76 if (k % 2 == 0) else 0.56)
        pan = math.sin(k * 0.85) * 0.45
        sig = synth_soft_pluck(m, dur_s=0.40, gain=g * vel)
        add_mono(sig, cur, pan=pan)
        cur += step
        k += 1


# ---------- 3. 丸く深いサブ＆ウォームベース ----------
def synth_bass(midi, dur_s, gain=0.28):
    n = int(round(dur_s * SR))
    t = np.arange(n, dtype=np.float64) / SR
    f = midi_to_hz(midi)
    sub = np.sin(2 * math.pi * f * t)
    warm = 0.22 * np.sin(4 * math.pi * f * t) * np.exp(-t / 0.18)
    env = env_ad(n, 0.010, dur_s * 0.78, curve=1.7)
    return (sub + warm) * env * gain


bass_line = [
    (5.0 * BEAT, 40), (5.75 * BEAT, 40), (6.5 * BEAT, 40), (7.0 * BEAT, 40), (8.0 * BEAT, 40), (9.0 * BEAT, 44),
    (10.0 * BEAT, 42), (10.75 * BEAT, 42), (11.5 * BEAT, 42), (12.0 * BEAT, 42), (13.0 * BEAT, 42), (14.0 * BEAT, 40),
    (15.0 * BEAT, 38), (15.75 * BEAT, 38), (16.5 * BEAT, 38), (17.0 * BEAT, 38), (18.0 * BEAT, 38), (19.0 * BEAT, 40),
    (20.0 * BEAT, 40), (20.75 * BEAT, 40), (21.5 * BEAT, 40), (22.0 * BEAT, 40), (23.0 * BEAT, 42), (24.0 * BEAT, 44),
    (27.0 * BEAT, 45),
]
for st, m in bass_line:
    du = 1.7 if st >= 26.5 * BEAT else BEAT * 0.72
    add_mono(synth_bass(m, du, gain=0.27 if st < 26.5 * BEAT else 0.30), st, pan=0.0)


# ---------- 4. 優しいリズム隊（丸いキック・ソフトスナップ・シルキーなシェイカー） ----------
rng = np.random.default_rng(2027)


def synth_soft_kick(gain=0.40):
    n = int(0.22 * SR)
    t = np.arange(n, dtype=np.float64) / SR
    # 115Hz -> 46Hz の丸く心地よいピッチエンベロープ（高域クリックなし）
    freq = 46.0 + 70.0 * np.exp(-t / 0.025)
    phase = 2 * math.pi * np.cumsum(freq) / SR
    a = np.clip(t / 0.003, 0.0, 1.0)
    body = np.sin(phase) * np.exp(-t / 0.085) * a
    return np.tanh(body * 1.2) * gain


def synth_shaker(accent=False, gain=0.045):
    dur = 0.085 if accent else 0.042
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float64) / SR
    noise = rng.standard_normal(n)
    # 2.5kHz - 5.5kHz の柔らかい帯域だけを通す（耳に刺さる8kHz以上をカット）
    bp = bandpass(noise, 2400.0, 5200.0)
    env = env_ad(n, 0.005, dur * 0.5, curve=2.2)
    return bp * env * gain


def synth_soft_snap(gain=0.14):
    n = int(0.14 * SR)
    t = np.arange(n, dtype=np.float64) / SR
    noise = rng.standard_normal(n)
    # 900Hz - 2800Hz の温かく上品なフィンガースナップ／ソフトクラップ
    bp = bandpass(noise, 900.0, 2800.0)
    env = (
        np.exp(-t / 0.010)
        + 0.65 * np.exp(-np.maximum(0, t - 0.011) / 0.032) * (t >= 0.011)
    )
    a = np.clip(t / 0.002, 0.0, 1.0)
    return bp * env * a * gain


kick_sig = synth_soft_kick()
snap_sig = synth_soft_snap()

for b in range(5, 25):
    bt = b * BEAT
    add_mono(kick_sig, bt, pan=0.0)
    if (b - 5) % 2 == 1:
        add_mono(snap_sig, bt, pan=0.05)
    add_mono(synth_shaker(accent=False, gain=0.035), bt + 0.25 * BEAT, pan=-0.20)
    add_mono(synth_shaker(accent=True, gain=0.052), bt + 0.50 * BEAT, pan=0.20)
    add_mono(synth_shaker(accent=False, gain=0.032), bt + 0.75 * BEAT, pan=-0.16)

add_mono(synth_soft_kick(gain=0.42), 27 * BEAT, pan=0.0)


# ---------- 5. 耳に優しいSE（エアリー・スウィッシュ、ヴィブラフォン・チャイム） ----------
def synth_soft_whoosh(dur_s=0.38, gain=0.11):
    n = int(dur_s * SR)
    t = np.arange(n, dtype=np.float64) / SR
    noise = rng.standard_normal(n)
    # 300Hz - 1600Hz の柔らかい空気のそよぎ（キンキンしない）
    air = bandpass(noise, 300.0, 1600.0)
    p = t / dur_s
    env = np.sin(math.pi * p) ** 1.8
    return air * env * gain


def synth_vib_chime(midi, dur_s=1.3, gain=0.12):
    """ヴィブラフォンのような丸く澄んだ響き（高次倍音を大幅カット）"""
    n = int(round(dur_s * SR))
    t = np.arange(n, dtype=np.float64) / SR
    f = midi_to_hz(midi)
    # わずかなトレモロ（ヴィブラフォン感）
    trem = 1.0 + 0.06 * np.sin(2 * math.pi * 5.2 * t)
    w = (
        1.0 * np.sin(2 * math.pi * f * t) * np.exp(-t / (dur_s * 0.48))
        + 0.16 * np.sin(2 * math.pi * f * 2.0 * t) * np.exp(-t / (dur_s * 0.18))
    ) * trem
    a = np.clip(t / 0.010, 0.0, 1.0)
    a = 0.5 - 0.5 * np.cos(math.pi * a)
    return w * a * gain


# 0.00s: オープニングの優しい起動音（MIDI 69, 73, 76 の心地よい帯域）
add_mono(synth_soft_whoosh(0.45, gain=0.10), 0.0, pan=0.0)
add_mono(synth_vib_chime(69, 1.5, gain=0.13), 0.08, pan=-0.25)
add_mono(synth_vib_chime(73, 1.7, gain=0.12), 0.22, pan=0.25)
add_mono(synth_vib_chime(76, 1.9, gain=0.11), 0.36, pan=0.0)

# シーン切替（柔らかなエア・スウィッシュ＋微かなタップ音）
for idx, bt_pos in enumerate([5, 10, 15, 20]):
    pan = -0.18 if idx % 2 == 0 else 0.18
    add_mono(synth_soft_whoosh(0.32, gain=0.12), bt_pos * BEAT - 0.16, pan=pan)
    # タブタップの柔らかい木製ポップ音（beat 10, 15, 20）
    if bt_pos >= 10:
        add_mono(synth_soft_pluck(76, dur_s=0.14, gain=0.09), bt_pos * BEAT - 0.12, pan=-0.12)

# Scene 6A (beat 25 - 27): 柔らかいウォーム・ライザー（180Hz -> 540Hz）
riser_dur = 2.0 * BEAT
rn = int(riser_dur * SR)
rt = np.arange(rn, dtype=np.float64) / SR
rp = rt / riser_dur
rfreq = 180.0 * (3.0 ** rp)
rsig = np.sin(2 * math.pi * np.cumsum(rfreq) / SR) * (rp ** 2.0) * 0.13
add_stereo(rsig, rsig, 25 * BEAT)
add_mono(synth_soft_whoosh(0.85, gain=0.13), 25 * BEAT + 0.08, pan=0.0)

# Beat 27 (12.65625s): フィナーレ・ヴィブラフォン・アルペジオ（Aadd9 の澄んだ余韻）
finale_notes = [64, 68, 69, 73, 76, 81]
for idx, m in enumerate(finale_notes):
    pan = ((idx % 2) * 2 - 1) * (0.12 + 0.06 * idx)
    add_mono(synth_vib_chime(m, dur_s=2.2, gain=0.11), 27 * BEAT + idx * 0.06, pan=pan)


# ---------- 6. ステレオ・ディレイ＆ウォーム空間リバーブ ----------
def apply_stereo_space(l_in, r_in):
    l_out = l_in.copy()
    r_out = r_in.copy()
    d1 = int(round(0.75 * BEAT * SR))
    d2 = int(round(1.50 * BEAT * SR))
    # 反射音はさらにローパスして奥行きを出す
    l_d = lowpass_1pole(l_in, 2400.0)
    r_d = lowpass_1pole(r_in, 2400.0)
    l_out[d1:] += r_d[:-d1] * 0.18
    r_out[d1:] += l_d[:-d1] * 0.18
    l_out[d2:] += l_d[:-d2] * 0.08
    r_out[d2:] += r_d[:-d2] * 0.08
    taps = [(0.031, 0.11), (0.053, 0.09), (0.079, 0.07), (0.119, 0.05), (0.173, 0.035)]
    for dt_s, g in taps:
        d = int(round(dt_s * SR))
        l_out[d:] += (l_d[:-d] * 0.6 + r_d[:-d] * 0.4) * g
        r_out[d:] += (r_d[:-d] * 0.6 + l_d[:-d] * 0.4) * g
    return l_out, r_out


L, R = apply_stereo_space(L, R)

# マスター段で優しいハイカット（4.8kHz以上を自然にロールオフして耳に刺さる成分を完全除去）
L = lowpass_1pole(L, 4800.0)
R = lowpass_1pole(R, 4800.0)

# 末尾 0.65秒を滑らかにフェードアウト
fade_n = int(0.65 * SR)
fade_curve = np.linspace(1.0, 0.0, fade_n) ** 1.8
L[-fade_n:] *= fade_curve
R[-fade_n:] *= fade_curve

# 優しいソフトリミッター＋正規化（-2.0 dBFS で聴き疲れしない音量感）
L = np.tanh(L * 1.05)
R = np.tanh(R * 1.05)
peak = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-9)
target = 10.0 ** (-2.0 / 20.0)
L = L / peak * target
R = R / peak * target

interleaved = np.empty(N * 2, dtype=np.int16)
interleaved[0::2] = np.clip(L * 32767.0, -32768, 32767).astype(np.int16)
interleaved[1::2] = np.clip(R * 32767.0, -32768, 32767).astype(np.int16)

here = os.path.dirname(os.path.abspath(__file__))
out_wav = os.path.join(here, "assets", "bgm.wav")
os.makedirs(os.path.dirname(out_wav), exist_ok=True)
with wave.open(out_wav, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(interleaved.tobytes())

print(f"generated: {out_wav} ({DURATION:.3f}s, {SR}Hz stereo, warm crystal mix)")
