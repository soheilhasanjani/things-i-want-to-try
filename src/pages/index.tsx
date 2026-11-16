import { MuteButton } from "@/components/ui/mute-button";

export function Example() {
  return (
    <div>
      <MuteButton>Mute</MuteButton>
      <MuteButton className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 aria-pressed:bg-neutral-900 aria-pressed:text-white">
        Mute
      </MuteButton>
    </div>
  );
}
