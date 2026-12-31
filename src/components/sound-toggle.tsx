"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/** Soft ambient chord synthesised in the browser, so there is no audio file to host or license. Off by default. */
export function SoundToggle() {
  const audio = useRef<AudioContext | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => () => { void audio.current?.close(); audio.current = null; }, []);

  function toggle() {
    if (on) {
      void audio.current?.suspend();
      return setOn(false);
    }
    if (!audio.current) {
      const ctx = new AudioContext();
      const master = ctx.createGain();
      master.gain.value = 0.05;
      master.connect(ctx.destination);
      [130.81, 196, 261.63, 329.63, 493.88].forEach((freq, i) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.value = 0.3;
        lfo.frequency.value = 0.04 + i * 0.023;
        depth.gain.value = 0.25;
        lfo.connect(depth).connect(gain.gain);
        osc.connect(gain).connect(master);
        osc.start();
        lfo.start();
      });
      audio.current = ctx;
    }
    void audio.current.resume();
    setOn(true);
  }

  return (
    <button type="button" onClick={toggle} aria-pressed={on} aria-label={on ? "Turn ambient sound off" : "Turn ambient sound on"}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-gold">
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}
