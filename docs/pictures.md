# Pictures

Each paper has one small, still picture that shows its idea in a real scene. They are 720 px wide, 3:2, in `public/previews/`; the name stands in the field `preview` of `content/publications.bib`.

| File | Shows | Made from |
|---|---|---|
| `drivema.jpg` | The plan that DriveMA-2B writes for "turn left" | One test clip of the Waymo Open Dataset: the front cameras joined by their calibration, the plan as saved |
| `fluidtest.jpg` | A plan (red) that runs into a parked car, and the path of the human driver (cyan) | The example "stationary vehicle collision" on https://fluidtest.web.app |
| `slam-former.jpg` | The map of an apartment | The end of `static/videos/frl_demo.mp4` on its [project page](https://tsinghua-mars-lab.github.io/SLAM-Former/), the black ground replaced by the light grey of this site |
| `driveagent-r1.jpg` | A junction, and the traffic light as the agent zooms in on it | `static/images/case-tool-5.png` on its [project page](https://tsinghua-mars-lab.github.io/DriveAgent-R1/) |
| `certificate.jpg` | The certificate without its printed frame | `public/projects/nureasoning-2026-certificate.jpg` |
| `../photo.jpg` | The profile photo, a closer square crop | `public/mini_marathon_profile_pic.jpg` |

The first two show scenes of the Waymo Open Dataset. Its terms ask for the notice under "Image credits" in the footer (`src/app/layout.tsx`): keep it as long as the pictures are there, and add a source when a new picture needs one.
