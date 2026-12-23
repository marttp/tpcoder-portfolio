import type { Component } from 'solid-js';

type Props = {
  name: string;
  nickname: string;
  statement: string[];
};

const IntroduceMyself: Component<Props> = ({ name, nickname, statement }) => (
  <section id="introduce-myself" class="grid items-center gap-7 lg:grid-cols-[32%_1fr] lg:gap-14">
    <img
      src="/assets/images/profile.webp"
      width="1850"
      height="1658"
      class="w-36 rounded-2xl lg:w-full"
      alt={name}
    />
    <div>
      <p class="mb-2 text-lg font-medium text-emerald-800 dark:text-primary-light">Hi, I’m {nickname}.</p>
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">{name}</h1>
      <div class="mt-5 max-w-prose space-y-3 leading-relaxed text-zinc-700 dark:text-zinc-300 lg:text-lg">
        {statement.map(paragraph => <p>{paragraph}</p>)}
      </div>
      <nav aria-label="More about me" class="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-medium text-emerald-800 dark:text-primary-light">
        <a href="/experience" class="hover:underline">Work experience <span aria-hidden="true">→</span></a>
        <a href="/blog" class="hover:underline">My writing <span aria-hidden="true">→</span></a>
      </nav>
    </div>
  </section>
);

export default IntroduceMyself;
