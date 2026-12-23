import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { TelcablesComponent } from '../../layout/telcables/telcables.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';

interface SectionNavItem {
  id: string;
  labelKey: string;
}

interface CorporateKpi {
  value: string;
  labelKey?: string;
  fallbackLabel?: string;
}

interface TimelineMilestone {
  year: string;
  image: string;
  textKey: string;
}

interface CoreValue {
  id: string;
  icon: 'heart' | 'sustainability' | 'star' | 'cog';
  titleKey: string;
  textKey: string;
}

interface ExecutiveLeader {
  id: string;
  nameKey: string;
  positionKey: string;
  bioKey: string;
  image: string;
  linkedin: string;
}

@Component({
  selector: 'app-acerca',
  imports: [RouterLink, MenuComponent, TelcablesComponent, RodapeComponent, TranslatePipe],
  templateUrl: './acerca.component.html',
  styleUrl: './acerca.component.css',
})
export class AcercaComponent implements AfterViewInit, OnDestroy {
  @ViewChild('bioDialog')
  private bioDialog?: ElementRef<HTMLDialogElement>;

  readonly corporateKpis: readonly CorporateKpi[] = [
    { value: '2009', fallbackLabel: 'SACS · MONET · WACS' },
    { value: '+1000', labelKey: 'num.datacenters' },
    { value: '+30', labelKey: 'num.pops' },
    { value: '+4', labelKey: 'num.continentes' },
  ];

  readonly sectionNav: readonly SectionNavItem[] = [
    { id: 'historia', labelKey: 'historia' },
    { id: 'valores', labelKey: 'empresa.valores.title' },
    { id: 'accionistas', labelKey: 'accionistas' },
    { id: 'lideranca', labelKey: 'lideranca' },
    { id: 'responsabilidade-social', labelKey: 'responsabilidade.social' },
  ];

  readonly activeSection = signal<string>('historia');
  private sectionObserver: IntersectionObserver | null = null;

  readonly milestones: TimelineMilestone[] = [
    { year: '2009', image: '/img/cronologia/ac-simbolo.png', textKey: 'empresa.timeline.2009' },
    { year: '2010', image: '/img/cronologia/back-bone.png', textKey: 'empresa.timeline.2010' },
    { year: '2011', image: '/img/cronologia/data-center.png', textKey: 'empresa.timeline.2011' },
    { year: '2012', image: '/img/cronologia/icones_0000s_0011_CABOS.png', textKey: 'empresa.timeline.2012' },
    { year: '2013', image: '/img/cronologia/premio.png', textKey: 'empresa.timeline.2013' },
    { year: '2014', image: '/img/cronologia/monet-fortaleza.png', textKey: 'empresa.timeline.2014' },
    { year: '2015', image: '/img/cronologia/apresentacao.png', textKey: 'empresa.timeline.2015' },
    { year: '2016', image: '/img/cronologia/monet-fortaleza.png', textKey: 'empresa.timeline.2016' },
    { year: '2017', image: '/img/cronologia/icones_0000s_0006_PREDIO.png', textKey: 'empresa.timeline.2017' },
    { year: '2018', image: '/img/cronologia/icones_0000s_0011_CABOS.png', textKey: 'empresa.timeline.2018' },
    { year: '2019', image: '/img/cronologia/certificacao.png', textKey: 'empresa.timeline.2019' },
    { year: '2021', image: '/img/cronologia/anti-ddos.png', textKey: 'empresa.timeline.2021' },
    { year: '2022', image: '/img/cronologia/clouds.png', textKey: 'empresa.timeline.2022' },
    { year: '2023', image: '/img/cronologia/certificacao.png', textKey: 'empresa.timeline.2023' },
    { year: '2024', image: '/img/cronologia/ac-simbolo.png', textKey: 'empresa.timeline.2024' },
  ];

  readonly values: CoreValue[] = [
    {
      id: 'paixao',
      icon: 'heart',
      titleKey: 'empresa.valores.paixao.title',
      textKey: 'empresa.valores.paixao.text',
    },
    {
      id: 'sustentabilidade',
      icon: 'sustainability',
      titleKey: 'empresa.valores.sustentabilidade.title',
      textKey: 'empresa.valores.sustentabilidade.text',
    },
    {
      id: 'talento',
      icon: 'star',
      titleKey: 'empresa.valores.talento.title',
      textKey: 'empresa.valores.talento.text',
    },
    {
      id: 'eficiencia',
      icon: 'cog',
      titleKey: 'empresa.valores.eficiencia.title',
      textKey: 'empresa.valores.eficiencia.text',
    },
  ];

  readonly leaders: ExecutiveLeader[] = [
    {
      id: 'angelo',
      nameKey: 'equipa.angelo_gama.name',
      positionKey: 'equipa.angelo_gama.position',
      bioKey: 'equipa.angelo_gama.bio',
      image: '/img/equipa/angelo-gama-min.webp',
      linkedin: 'https://www.linkedin.com/in/%C3%A2ngelo-gama-943a071',
    },
    {
      id: 'laura',
      nameKey: 'equipa.laura_carneiro.name',
      positionKey: 'equipa.laura_carneiro.position',
      bioKey: 'equipa.laura_carneiro.bio',
      image: '/img/equipa/laura-carneiro-min.webp',
      linkedin: 'https://www.linkedin.com/in/laura-carneiro-25251755',
    },
    {
      id: 'rui',
      nameKey: 'equipa.rui_faria.name',
      positionKey: 'equipa.rui_faria.position',
      bioKey: 'equipa.rui_faria.bio',
      image: '/img/equipa/rui-faria-min.webp',
      linkedin: 'https://www.linkedin.com/in/rui-a-faria-18610419',
    },
    {
      id: 'virgilio',
      nameKey: 'equipa.virgilio_alves.name',
      positionKey: 'equipa.virgilio_alves.position',
      bioKey: 'equipa.virgilio_alves.bio',
      image: '/img/equipa/virgilio-alves.webp',
      linkedin: 'https://www.linkedin.com/in/virgiliotalves',
    },
    {
      id: 'adriano',
      nameKey: 'adriano-caldevilla-name',
      positionKey: 'adriano-caldevilla-position',
      bioKey: 'adriano-caldevilla-bio',
      image: '/img/equipa/adriano-caldevilla-min.webp',
      linkedin: 'https://www.linkedin.com/in/adrianocaldevilla/',
    },
    {
      id: 'julio',
      nameKey: 'equipa.julio_chilela.name',
      positionKey: 'equipa.julio_chilela.position',
      bioKey: 'equipa.julio_chilela.bio',
      image: '/img/equipa/julio-chilela-min.webp',
      linkedin: 'https://www.linkedin.com/in/julio-gabriel-chilela-016578b4',
    },
    {
      id: 'arlindo',
      nameKey: 'equipa.arlindo.name',
      positionKey: 'equipa.arlindo.position',
      bioKey: 'equipa.arlindo.bio',
      image: '/img/equipa/arlindo-min.webp',
      linkedin: 'https://www.linkedin.com/in/arlindo-alves-8208891b',
    },
    {
      id: 'samuel',
      nameKey: 'equipa.samuel_carvalho.name',
      positionKey: 'equipa.samuel_carvalho.position',
      bioKey: 'equipa.samuel_carvalho.bio',
      image: '/img/equipa/samuel-carvalho-min.webp',
      linkedin: 'https://www.linkedin.com/in/samuel-carvalhobranddirector2',
    },
    {
      id: 'artur',
      nameKey: 'equipa.artur_mendes.name',
      positionKey: 'equipa.artur_mendes.position',
      bioKey: 'equipa.artur_mendes.bio',
      image: '/img/equipa/artur-mendes-min.webp',
      linkedin: 'https://www.linkedin.com/in/artur-mendes-0023ba',
    },
    {
      id: 'fernando',
      nameKey: 'equipa.fernando_fernandes.name',
      positionKey: 'equipa.fernando_fernandes.position',
      bioKey: 'equipa.fernando_fernandes.bio',
      image: '/img/equipa/fernando-fernandes-min.webp',
      linkedin: 'https://www.linkedin.com/in/fernando-fernandes-677241a8/',
    },
    {
      id: 'carlos',
      nameKey: 'equipa.carlos_ferraz.name',
      positionKey: 'equipa.carlos_ferraz.position',
      bioKey: 'equipa.carlos_ferraz.bio',
      image: '/img/equipa/carlos-ferraz.webp',
      linkedin: 'https://www.linkedin.com/in/carlos-alexandre-dias-ferraz-3a650024/',
    },
    {
      id: 'sudhir',
      nameKey: 'equipa.sudhir_juggernath.name',
      positionKey: 'equipa.sudhir_juggernath.position',
      bioKey: 'equipa.sudhir_juggernath.bio',
      image: '/img/equipa/suddhir-juggernath-min.webp',
      linkedin: 'https://www.linkedin.com/in/sudhir-juggernath-7545068',
    },
    {
      id: 'mahen',
      nameKey: 'equipa.mahen_mahido.name',
      positionKey: 'equipa.mahen_mahido.position',
      bioKey: 'equipa.mahen_mahido.bio',
      image: '/img/equipa/mahen-naidu-min.webp',
      linkedin: 'https://www.linkedin.com/in/mahen-naidu-aab8595a',
    },
  ];

  readonly activeMilestoneIndex = signal(0);
  readonly activeCsrSlide = signal(0);
  readonly selectedLeader = signal<ExecutiveLeader | null>(null);

  constructor(private readonly translate: TranslateService) {}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = this.sectionNav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!targets.length) {
      return;
    }

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          this.activeSection.set(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -58% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    targets.forEach((el) => this.sectionObserver?.observe(el));
  }

  scrollToSection(sectionId: string): void {
    this.activeSection.set(sectionId);
    if (typeof document === 'undefined') {
      return;
    }
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  get activeMilestone(): TimelineMilestone {
    return this.milestones[this.activeMilestoneIndex()];
  }

  selectMilestone(index: number): void {
    this.activeMilestoneIndex.set(index);
  }

  prevMilestone(): void {
    const current = this.activeMilestoneIndex();
    this.activeMilestoneIndex.set(current > 0 ? current - 1 : this.milestones.length - 1);
  }

  nextMilestone(): void {
    const current = this.activeMilestoneIndex();
    this.activeMilestoneIndex.set((current + 1) % this.milestones.length);
  }

  selectCsrSlide(index: number): void {
    this.activeCsrSlide.set(index);
  }

  prevCsrSlide(): void {
    this.activeCsrSlide.set(this.activeCsrSlide() === 0 ? 1 : 0);
  }

  nextCsrSlide(): void {
    this.activeCsrSlide.set(this.activeCsrSlide() === 1 ? 0 : 1);
  }

  openLeaderBio(leader: ExecutiveLeader): void {
    this.selectedLeader.set(leader);
    const dialog = this.bioDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    this.setBodyScrollLock(true);
  }

  closeLeaderBio(): void {
    const dialog = this.bioDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.selectedLeader.set(null);
    this.setBodyScrollLock(false);
  }

  onBioDialogClosed(): void {
    this.selectedLeader.set(null);
    this.setBodyScrollLock(false);
  }

  onBioBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeLeaderBio();
    }
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    const dialog = this.bioDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.setBodyScrollLock(false);
  }

  private setBodyScrollLock(locked: boolean): void {
    if (typeof document !== 'undefined' && document.body) {
      document.body.style.overflow = locked ? 'hidden' : '';
    }
  }
}
