import { ArrowRight, Check, Expand, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Project, ProjectChapter, ProjectStory as Story } from "@/lib/site-data";

export function StoryImage({ image }: { image: NonNullable<ProjectChapter["image"]> }) {
  return <figure className="case-image">
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="case-image-trigger" aria-label={`Ampliar: ${image.caption}`}>
          <img src={image.src} alt={image.caption} loading="lazy" width={1440} height={1000} />
          <span className="case-image-expand"><Expand aria-hidden="true" /></span>
        </Button>
      </DialogTrigger>
      <DialogContent className="case-lightbox" aria-describedby={undefined}>
        <DialogTitle>{image.caption}</DialogTitle>
        <img src={image.src} alt={image.caption} />
        <a href={image.sourceUrl} target="_blank" rel="noreferrer" className="text-sm text-primary underline">Ver página de origem</a>
      </DialogContent>
    </Dialog>
    <figcaption>{image.caption}</figcaption>
  </figure>;
}

export function ProjectFlow({ story, project }: { story: Story; project: Project }) {
  return <div className="case-flow-visual">
    <div className="case-flow-heading">
      <span>{project.name}</span>
      <span className="case-flow-label">{project.slug === "vendora" ? "Arquitectura proposta" : "Percurso funcional"}</span>
    </div>
    <ol className="case-flow">
      {story.flow.map((step, i) => <li key={step.title}>
        <span className="case-flow-number">{String(i + 1).padStart(2, "0")}</span>
        <h3>{step.title}</h3><p>{step.detail}</p>
        {i < story.flow.length - 1 && <ArrowRight className="case-flow-arrow" aria-hidden="true" />}
      </li>)}
    </ol>
    {project.slug === "vendora" && <div className="case-agent-row">
      {["Marketing IA", "Vendas IA", "Análise IA"].map(agent => <span key={agent}>{agent}</span>)}
      <p><ShieldCheck aria-hidden="true" /> Acções enquadradas por regras e permissões</p>
    </div>}
  </div>;
}

export function StoryChapters({ story }: { story: Story }) {
  return <div id="solucao">
    {story.chapters.map((chapter, i) => <section key={chapter.title} className={`case-chapter ${i % 2 === 1 ? "case-chapter-tinted" : ""}`}>
      <div className="case-inner">
        <div className="case-chapter-grid">
          <div className="case-chapter-copy">
            <p className="case-kicker"><span>{String(i + 1).padStart(2, "0")}</span> {chapter.label}</p>
            <h2>{chapter.title}</h2>
            <p className="case-body">{chapter.body}</p>
          </div>
          <ul className="case-points">
            {chapter.points.map(point => <li key={point}><Check aria-hidden="true" /><span>{point}</span></li>)}
          </ul>
        </div>
        {chapter.image && <StoryImage image={chapter.image} />}
      </div>
    </section>)}
  </div>;
}

export function ProjectContact({ project, href }: { project: Project; href: string }) {
  return <section className="case-contact" id="demonstracao">
    <div className="case-inner">
      <p className="case-kicker">O próximo passo</p>
      <h2>{project.services.includes("Website") || project.services.includes("Design") ? "Uma presença assim para o seu negócio?" : "Veja como se aplica ao seu negócio."}</h2>
      <p>Converse com a Cachilúvia sobre o {project.name} e as necessidades da sua organização.</p>
      <Button asChild size="lg" className="case-brand-button">
        <a href={href} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Falar sobre este projecto</a>
      </Button>
    </div>
  </section>;
}