# Project Resonance

## An editable guitar performance, from one note to the final mix

**Listen to Outro V6.5**, a 53-second recreation of the outro from Pink Floyd's *Comfortably Numb*. [V6.5 listening demo](../../apps/portfolio-hub/public/resonance/outro-v6.5.mp3?raw=1)

**Watch the held D at 0:39.596.** The walkthrough plays the before and after, shows the editable pitch curve, and plays an excerpt from a fresh OpenDaw export. [Walkthrough video](../../apps/portfolio-hub/public/resonance/held-d-walkthrough.mp4?raw=1) · [Timed transcript](../../apps/portfolio-hub/public/resonance/held-d-en.vtt)

![The revised pitch curve in the guitar expression editor](../../apps/portfolio-hub/public/resonance/held-d-poster.jpg)

I directed the listening and revisions. After hearing the held note, I asked for a shorter sustain, subtle irregular vibrato, and a natural decay while keeping the D. The edit shortened the note from 1.44 to 1.26 seconds. V6.2 and V6.4 provide the before and after with all six backing stems identical. V6.5 reuses the V6.4 lead and adjusts the backing balance and mastering.

The lead uses 134 editable MIDI events with note-specific expression in OpenDaw. GPT developed a sample-based guitar renderer and integrated it with the DAW's project and freeze workflow. The renderer uses recorded guitar samples, amp and cabinet processing, and stereo effects. The Windows host uses existing audio and UI libraries. The accompaniment is carried as six audio stems, and final stereo mastering runs offline.

**Render verification.** OpenDaw saved, reopened, and exported the 53-second stereo session. The seven-track sum matched the native export after two samples of alignment. The walkthrough uses a new native export and applies the V6.5 master chain to it. V6.4 and V6.5 both measure −11.9 LUFS integrated.

[Single-note check](../../apps/portfolio-hub/public/resonance/held-D-v64.json) · [OpenDaw verification](../../apps/portfolio-hub/public/resonance/native-v65.json) · [Mix measurements](../../apps/portfolio-hub/public/resonance/mix-v65.json)

[Download the complete project bundle](../../apps/portfolio-hub/public/resonance/project-resonance-bundle.zip?raw=1) or [open the live portfolio case study](https://ai-project-portfolio-portfolio-hub.vercel.app/case-studies#resonance).
