import { Component, Input, OnChanges, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { MenuComponent } from '../menu/menu.component';
import { Ad2Component } from '../ad2/ad2.component';
import { RodapeComponent } from '../rodape/rodape.component';

export interface LocalizedText {
  pt: string;
  en: string;
  fr?: string;
}

export interface CategoryAccordionItem {
  title: LocalizedText;
  description: LocalizedText;
  bullets: readonly LocalizedText[];
}

export interface CategoryTab {
  id: string;
  label: LocalizedText;
  icon: string;
  bannerImage: string;
  bannerPill: LocalizedText;
  kicker: LocalizedText;
  title: LocalizedText;
  highlights: readonly LocalizedText[];
  industries: readonly LocalizedText[];
  capabilities: readonly LocalizedText[];
  productRoute: string;
  platformUrl?: string;
  platformLabel?: LocalizedText;
  accordionHeader: LocalizedText;
  accordions: readonly CategoryAccordionItem[];
}

export interface CategoryPageConfig {
  badge: LocalizedText;
  badgeIcon: string;
  heroImage: string;
  heroSrcset?: string;
  titleLine1: LocalizedText;
  titleHighlight: LocalizedText;
  subtext: LocalizedText;
  tabs: readonly CategoryTab[];
}

type LangCode = 'pt' | 'en' | 'fr';

const UI_COPY: Record<
  LangCode,
  {
    industries: string;
    capabilities: string;
    explore: string;
    platform: string;
    talkExpert: string;
  }
> = {
  pt: {
    industries: 'Sectores-Alvo',
    capabilities: 'Capacidades Principais',
    explore: 'Explorar Solução',
    platform: 'Aceder à Plataforma',
    talkExpert: 'Falar com um especialista',
  },
  en: {
    industries: 'Target Industries',
    capabilities: 'Key Capabilities',
    explore: 'Explore Solution',
    platform: 'Open Platform',
    talkExpert: 'Talk to an expert',
  },
  fr: {
    industries: 'Secteurs Cibles',
    capabilities: 'Capacités Clés',
    explore: 'Explorer la Solution',
    platform: 'Accéder à la Plateforme',
    talkExpert: 'Parler à un expert',
  },
};

@Component({
  selector: 'app-category-showcase',
  standalone: true,
  imports: [RouterLink, MenuComponent, Ad2Component, RodapeComponent],
  templateUrl: './category-showcase.component.html',
  styleUrl: './category-showcase.component.css',
})
export class CategoryShowcaseComponent implements OnInit, OnChanges, OnDestroy {
  @Input({ required: true }) config!: CategoryPageConfig;

  private readonly route = inject(ActivatedRoute);
  private readonly translate = inject(TranslateService);

  readonly activeTabIndex = signal(0);
  readonly openAccordionIndex = signal(0);
  readonly lang = signal<LangCode>('pt');

  private readonly subs = new Subscription();

  ngOnInit(): void {
    this.syncLang(this.translate.currentLang || this.translate.defaultLang || 'pt');

    this.subs.add(
      this.translate.onLangChange.subscribe((e) => this.syncLang(e.lang)),
    );

    this.subs.add(
      this.route.fragment.subscribe((fragment) => {
        if (!fragment || !this.config?.tabs?.length) return;
        const idx = this.config.tabs.findIndex((t) => t.id === fragment);
        if (idx >= 0) {
          this.selectTab(idx);
          setTimeout(() => {
            const el = document.getElementById('category-showcase-panel');
            if (el) {
              const top = el.getBoundingClientRect().top + window.scrollY - 120;
              window.scrollTo({ top, behavior: 'smooth' });
            }
          }, 80);
        }
      }),
    );
  }

  ngOnChanges(): void {
    if (this.config?.tabs?.length && this.activeTabIndex() >= this.config.tabs.length) {
      this.activeTabIndex.set(0);
      this.openAccordionIndex.set(0);
    }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  get activeTab(): CategoryTab {
    return this.config.tabs[this.activeTabIndex()] ?? this.config.tabs[0];
  }

  get ui() {
    return UI_COPY[this.lang()];
  }

  t(text?: LocalizedText): string {
    if (!text) return '';
    const l = this.lang();
    if (l === 'fr') return text.fr || text.en || text.pt;
    if (l === 'en') return text.en || text.pt;
    return text.pt || text.en;
  }

  selectTab(index: number): void {
    if (index === this.activeTabIndex()) return;
    this.activeTabIndex.set(index);
    this.openAccordionIndex.set(0);
  }

  toggleAccordion(index: number): void {
    this.openAccordionIndex.set(this.openAccordionIndex() === index ? -1 : index);
  }

  private syncLang(raw: string): void {
    const code = (raw || 'pt').toLowerCase().slice(0, 2);
    if (code === 'en' || code === 'fr' || code === 'pt') {
      this.lang.set(code);
    } else {
      this.lang.set('pt');
    }
  }
}
