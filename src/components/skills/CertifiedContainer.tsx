import { For } from 'solid-js';

interface CertifiedContainerProps {
    label: string;
    certifiedList: Certified[];
}

interface Certified {
    name: string;
    category: string[];
    issuedDate: string;
    expiredDate: string;
    resources: CertifiedResource[];
}

interface CertifiedResource {
    type: string;
    url: string;
}

const CertifiedContainer = (props: CertifiedContainerProps) => (
    <div class="border-t border-zinc-200 py-8 dark:border-zinc-700">
        <h2 class="text-2xl font-bold tracking-tight mb-6">{props.label}</h2>
        <div class="flex flex-wrap gap-2">
            <For each={props.certifiedList}>
                {(certified) => {
                    const isExpired = new Date(certified.expiredDate) < new Date();
                    return (<a
                        href={certified.resources[0]?.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="block border border-zinc-300 dark:border-zinc-700 py-2 px-3 rounded-md text-sm hover:underline"
                    >
                        {certified.name}{isExpired ? ' [EXPIRED]' : ''}
                    </a>)
                }}
            </For>
        </div>
    </div>
);

export default CertifiedContainer;
