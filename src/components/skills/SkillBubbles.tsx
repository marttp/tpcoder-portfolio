import { For } from 'solid-js';

interface SkillBubblesProps {
  label: string;
  skills: string[];
}

const SkillBubbles = (props: SkillBubblesProps) => (
  <div class="grid items-start gap-2 lg:grid-cols-[14rem_1fr] lg:gap-6">
    <h3 class="font-semibold lg:pt-1">{props.label}</h3>
    <ul class="flex flex-wrap gap-2">
      <For each={props.skills}>
        {(skill) => (
          <li class="rounded-md bg-emerald-50 px-3 py-1 text-sm text-primary-dark dark:bg-emerald-950 dark:text-emerald-100">
            {skill}
          </li>
        )}
      </For>
    </ul>
  </div>
);

export default SkillBubbles;
