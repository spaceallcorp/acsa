import { EnvironmentInjector, inject, runInInjectionContext } from '@angular/core';
import { CanActivateFn, GuardResult, Routes } from '@angular/router';
import { firstValueFrom, isObservable } from 'rxjs';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { productResolver } from './resolvers/produtc-resolver';

const lazyAuthGuard: CanActivateFn = async (route, state): Promise<GuardResult> => {
  const injector = inject(EnvironmentInjector);
  const { AuthGuard } = await import('./guards/auth.guards');
  const result = runInInjectionContext(injector, () => AuthGuard.canActivate(route, state));
  return isObservable(result) ? firstValueFrom(result) : result;
};

export const routes: Routes = [
  {
    path: '',
    component: InicioComponent,
    title: 'Angola Cables | Conectividade, Cloud e Data Centers',
    data: {
      seo: {
        description:
          'Operador global de telecomunicações com cabos submarinos SACS, MONET e WACS, data centers, cloud e cibersegurança para empresas em África e Américas.',
        type: 'website',
      },
    },
  },
  {
    path: 'inicio',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: 'sobre',
    loadComponent: () =>
      import('./paginas/acerca/acerca.component').then((m) => m.AcercaComponent),
    title: 'Sobre a Angola Cables | Backbone Global e Cabos Submarinos',
    data: {
      seo: {
        description:
          'Multinacional de telecomunicações que opera o backbone atlântico com os cabos SACS, MONET e WACS, conectando África, Américas e Europa com baixa latência.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'conta',
    loadComponent: () =>
      import('./paginas/signup/signup.component').then((m) => m.SignupComponent),
    title: 'Criar Conta de Parceiro | Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'indicador',
    loadComponent: () =>
      import('./paginas/indicador/indicador.component').then((m) => m.IndicadorComponent),
    title: 'Indicadores de Rede e Desempenho | Angola Cables',
    data: {
      seo: {
        description:
          'Indicadores de desempenho, cobertura de rede e métricas de qualidade dos serviços Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'agente',
    loadComponent: () =>
      import('./paginas/agente/agente.component').then((m) => m.AgenteComponent),
    title: 'Programa de Agentes e Parceiros | Angola Cables',
    data: {
      seo: {
        description:
          'Torne-se agente ou parceiro comercial da Angola Cables e ofereça soluções de conectividade e cloud.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'datacenter',
    loadComponent: () =>
      import('./paginas/datacenter/datacenter.component').then((m) => m.DatacenterComponent),
    title: 'Data Centers em Luanda e Fortaleza | Angola Cables',
    data: {
      seo: {
        description:
          'Infra-estrutura neutra de data centers com certificação internacional, alta disponibilidade, segurança física 24/7 e interconexão directa aos cabos SACS.',
        type: 'service',
      },
    },
  },
  {
    path: 'angonap2',
    loadComponent: () =>
      import('./paginas/angonap2/angonap2.component').then((m) => m.Angonap2Component),
    title: 'AngoNAP Fortaleza | Data Center e Hub de Interconexão',
    data: {
      seo: {
        description:
          'Conheça o AngoNAP Fortaleza: data center neutro que interliga cabos submarinos SACS e MONET a operadores, provedores de cloud, CDNs e IXPs globais.',
        type: 'service',
      },
    },
  },
  {
    path: 'eventos',
    loadComponent: () =>
      import('./paginas/eventos-ac/eventos-ac.component').then((m) => m.EventosAcComponent),
    title: 'Eventos e Conferências | Angola Cables',
    data: {
      seo: {
        description:
          'Eventos, conferências e feiras onde a Angola Cables participa e apresenta as suas soluções.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'blog',
    loadComponent: () =>
      import('./paginas/blog/blog.component').then((m) => m.BlogComponent),
    title: 'Blog de Conectividade, Cloud e Segurança | Angola Cables',
    data: {
      seo: {
        description:
          'Artigos e análises sobre conectividade, cloud, data centers e cibersegurança.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'artigo',
    loadComponent: () =>
      import('./templates/artigo/artigo.component').then((m) => m.ArtigoComponent),
    title: 'Artigo | Angola Cables',
    data: {
      seo: {
        description:
          'Artigos técnicos e novidades da Angola Cables sobre conectividade, cloud e cibersegurança.',
        type: 'article',
        noindex: true,
      },
    },
  },
  {
    path: 'conectividade',
    loadComponent: () =>
      import('./paginas/conectividade/conectividade.component').then((m) => m.ConectividadeComponent),
    title: 'Conectividade Global: IP Transit e DIA | Angola Cables',
    data: {
      seo: {
        description:
          'Soluções de conectividade submarina e terrestre: IP Transit, IPLC, Remote Peering, DIA, GDI e ACloud Connect via cabos SACS, MONET e WACS com SLA 24/7.',
        image: '/img/banner-iptransit-fix.webp',
        type: 'service',
      },
    },
  },
  {
    path: 'connectivity',
    redirectTo: 'conectividade',
    pathMatch: 'full',
  },
  {
    path: 'cloud',
    loadComponent: () =>
      import('./paginas/cloudservices/cloudservices.component').then((m) => m.CloudservicesComponent),
    title: 'Cloud Empresarial e Kubernetes Gerido | Angola Cables',
    data: {
      seo: {
        description:
          'Serviços de cloud soberana e escalável: Clouds2Africa, Backup2Africa, Managed Kubernetes e Storage-as-a-Service em data centers com suporte 24/7.',
        image: '/img/banner-cloud-2.webp',
        type: 'service',
      },
    },
  },
  {
    path: 'data-center',
    loadComponent: () =>
      import('./paginas/datacentersevices/datacentersevices.component').then(
        (m) => m.DatacentersevicesComponent,
      ),
    title: 'Serviços de Data Center e Colocation | Angola Cables',
    data: {
      seo: {
        description:
          'Colocation de alta disponibilidade, Managed Services 24/7 e interconexão directa aos cabos SACS e MONET nos data centers AngoNAP em Luanda e Fortaleza.',
        image: '/img/servicos/datacenter.webp',
        type: 'service',
      },
    },
  },
  {
    path: 'seguranca',
    loadComponent: () =>
      import('./paginas/seguranca/seguranca.component').then((m) => m.SegurancaComponent),
    title: 'Cibersegurança Gerida, Anti-DDoS e WAF | Angola Cables',
    data: {
      seo: {
        description:
          'Proteja redes, servidores de origem, aplicações e DNS com Clean Pipe Anti-DDoS, Origin Protection, WAF gerido e DNS Anycast monitorizados 24/7.',
        image: '/img/produtos/seguranca-hero.jpg',
        type: 'service',
      },
    },
  },
  {
    path: 'security',
    redirectTo: 'seguranca',
    pathMatch: 'full',
  },
  {
    path: 'security/report',
    loadComponent: () =>
      import('./paginas/security-report/security-report.component').then(
        (m) => m.SecurityReportComponent,
      ),
    title: 'Relatório CiberSegurança África 2026 | Angola Cables',
    data: {
      seo: {
        description:
          'Nigéria, Angola e África do Sul: os ataques DDoS, as leis e o que vimos na rede Shields2Africa da Angola Cables em 2026. Descarregue o relatório completo em PT ou EN.',
        image: '/img/produtos/seguranca-banner.webp',
        type: 'article',
      },
    },
  },
  {
    path: 'service-contact',
    redirectTo: 'contacto',
    pathMatch: 'full',
  },
  {
    path: 'noticias',
    loadComponent: () =>
      import('./paginas/noticias/noticias.component').then((m) => m.NoticiasComponent),
    title: 'Notícias e Comunicados | Angola Cables',
    data: {
      seo: {
        description:
          'Últimas notícias, anúncios e novidades da Angola Cables e do sector das telecomunicações.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./paginas/contacto/contacto.component').then((m) => m.ContactoComponent),
    title: 'Contacte a Angola Cables | Vendas B2B e Suporte 24/7',
    data: {
      seo: {
        description:
          'Fale com os especialistas da Angola Cables para soluções de IP Transit, cloud, colocation e cibersegurança, ou obtenha suporte técnico através do nosso NOC.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'recrutamento',
    loadComponent: () =>
      import('./paginas/recrutamento/recrutamento.component').then((m) => m.RecrutamentoComponent),
    title: 'Carreiras e Recrutamento | Angola Cables',
    data: {
      seo: {
        description:
          'Oportunidades de carreira e vagas abertas na Angola Cables em Angola e no exterior.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'virtualizacao',
    loadComponent: () =>
      import('./paginas/virtualizacao/virtualizacao.component').then((m) => m.VirtualizacaoComponent),
    title: 'Virtualização de Servidores e SD-WAN | Angola Cables',
    data: {
      seo: {
        description:
          'Virtualização de servidores e desktop com plataformas escaláveis, isolamento de cargas de trabalho e gestão centralizada.',
        type: 'service',
      },
    },
  },
  {
    path: 'erp',
    loadComponent: () =>
      import('./paginas/erp/erp.component').then((m) => m.ErpComponent),
    title: 'Cloud2ERP: Gestão Empresarial na Cloud | Angola Cables',
    data: {
      seo: {
        description:
          'Cloud2ERP: solução ERP em cloud para gestão financeira, logística e operações, com implantação rápida e suporte local.',
        type: 'service',
      },
    },
  },
  {
    path: 'trust-center',
    loadComponent: () =>
      import('./paginas/trust-center/trust-center.component').then((m) => m.TrustCenterComponent),
    title: 'Trust Center | Certificações ISO e Segurança | Angola Cables',
    data: {
      seo: {
        description:
          'Consulte as certificações ISO 27001, 22301, 9001, 20000-1 e 37001, rankings globais CAIDA ASRank e políticas de segurança e conformidade da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'artigos/ip-transit-chave',
    loadComponent: () =>
      import('./dummy/artigos/iptransit/iptransit.component').then((m) => m.IptransitComponent),
    title: 'IP Transit: O que é e Como Escolher | Angola Cables',
    data: {
      seo: {
        description:
          'Guia sobre IP Transit: como funciona, que critérios considerar e por que a redundância de rotas é essencial.',
        image: '/img/banner-iptransit.webp',
        type: 'article',
      },
    },
  },
  {
    path: 'artigos/ciberseguranca',
    loadComponent: () =>
      import('./dummy/artigos/cibersec/cibersec.component').then((m) => m.CibersecComponent),
    title: 'Cibersegurança para Redes Empresariais | Angola Cables',
    data: {
      seo: {
        description:
          'Boas práticas de cibersegurança para proteger redes e aplicações empresariais contra ataques e indisponibilidade.',
        image: '/img/produtos/seguranca-hero.jpg',
        type: 'article',
      },
    },
  },
  {
    path: 'artigos/cloud2-como-montar',
    loadComponent: () =>
      import('./dummy/artigos/cloud2-montagem/cloud2-montagem.component').then(
        (m) => m.Cloud2MontagemComponent,
      ),
    title: 'Clouds2Africa: Como Montar a Sua Cloud | Angola Cables',
    data: {
      seo: {
        description:
          'Passo a passo para implementar uma infra-estrutura cloud com a plataforma Cloud2Africa da Angola Cables.',
        image: '/img/banner-cloud-2.webp',
        type: 'article',
      },
    },
  },
  {
    path: 'mkt-proibido',
    loadComponent: () =>
      import('./paginas/dashboard/dashboard.component').then((m) => m.DashboardComponent),
    title: 'Marketing | Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./paginas/dashboard/dashboard.component').then((m) => m.DashboardComponent),
    title: 'Dashboard | Angola Cables',
    canActivate: [lazyAuthGuard],
    data: { seo: { noindex: true } },
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./paginas/login/login.component').then((m) => m.LoginComponent),
    title: 'Login | Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./layout/product-detail/product-detail.component').then(
        (m) => m.ProductDetailComponent,
      ),
    resolve: {
      productName: productResolver,
    },
    title: 'Soluções e Produtos | Angola Cables',
    data: {
      seo: {
        description:
          'Conheça em detalhe as soluções de conectividade, cloud, data center e cibersegurança da Angola Cables.',
        type: 'product',
      },
    },
  },
  {
    path: 'termos-condicoes',
    loadComponent: () =>
      import('./paginas/termos-condicoes/termos-condicoes.component').then(
        (m) => m.TermosCondicoesComponent,
      ),
    title: 'Termos e Condições | Angola Cables',
    data: {
      seo: {
        description: 'Termos e condições gerais de acesso e utilização do portal da Angola Cables.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'privacy-policies',
    loadComponent: () =>
      import('./paginas/privacy-policies/privacy-policies.component').then(
        (m) => m.PrivacyPoliciesComponent,
      ),
    title: 'Políticas de Privacidade | Angola Cables',
    data: {
      seo: {
        description: 'Política de privacidade e tratamento de dados pessoais da Angola Cables.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'cookies-policies',
    loadComponent: () =>
      import('./paginas/politicas-cookies/politicas-cookies.component').then(
        (m) => m.PoliticasCookiesComponent,
      ),
    title: 'Políticas de Cookies | Angola Cables',
    data: {
      seo: {
        description: 'Política de utilização de cookies no site da Angola Cables.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'politicas-cont-negocios',
    loadComponent: () =>
      import('./paginas/politicas-cont-negocios/politicas-cont-negocios.component').then(
        (m) => m.PoliticasContNegociosComponent,
      ),
    title: 'Continuidade de Negócios | Angola Cables',
    data: {
      seo: {
        description:
          'Política de continuidade de negócios e recuperação de desastres da Angola Cables.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'politicas-contrat',
    loadComponent: () =>
      import('./paginas/politicas-contrat/politicas-contrat.component').then(
        (m) => m.PoliticasContratComponent,
      ),
    title: 'Políticas de Contratação | Angola Cables',
    data: {
      seo: {
        description:
          'Política de aquisição e relacionamento com fornecedores da Angola Cables.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'politicas-id-dued',
    loadComponent: () =>
      import('./paginas/politicas-id-duediligence/politicas-id-duediligence.component').then(
        (m) => m.PoliticasIdDuediligenceComponent,
      ),
    title: 'Políticas de Due Diligence | Angola Cables',
    data: {
      seo: {
        description:
          'Política de identificação, aceitação e due diligence de clientes e parceiros.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'politicas-seginf',
    loadComponent: () =>
      import('./paginas/politicas-seginf/politicas-seginf.component').then(
        (m) => m.PoliticasSeginfComponent,
      ),
    title: 'Segurança da Informação | Angola Cables',
    data: {
      seo: {
        description:
          'Política de segurança da informação para fornecedores e prestadores de serviços.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'sgi',
    loadComponent: () =>
      import('./paginas/sgi/sgi.component').then((m) => m.SgiComponent),
    title: 'Sistema de Gestão Integrado (SGI) | Angola Cables',
    data: {
      seo: {
        description: 'Política do Sistema de Gestão Integrado da Angola Cables.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'anti',
    loadComponent: () =>
      import('./paginas/anti/anti.component').then((m) => m.AntiComponent),
    title: 'Política Anti-Suborno | Angola Cables',
    data: {
      seo: {
        description: 'Política anticorrupção e anti-suborno da Angola Cables.',
        type: 'webpage',
        noindex: true,
      },
    },
  },
  {
    path: 'community-lists',
    loadComponent: () =>
      import('./paginas/community-lists/community-lists.component').then(
        (m) => m.CommunityListsComponent,
      ),
    title: 'BGP Community Lists (AS37468) | Angola Cables',
    data: {
      seo: {
        description: 'Listas comunitárias e contactos de redes da comunidade Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'artigos',
    loadComponent: () =>
      import('./layout/artigo-lista/artigo-lista.component').then(
        (m) => m.ArtigoListaComponent,
      ),
    title: 'Artigos Técnicos e Guias | Angola Cables',
    data: {
      seo: {
        description:
          'Guias e artigos técnicos sobre IP Transit, cibersegurança, cloud e infra-estrutura de rede.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'artigo/:id',
    loadComponent: () =>
      import('./layout/artigo/artigo.component').then((m) => m.ArtigoComponent),
    title: 'Artigo Técnico | Angola Cables',
    data: {
      seo: {
        description:
          'Leia artigos técnicos e análises da Angola Cables sobre telecomunicações, cloud e cibersegurança.',
        type: 'article',
      },
    },
  },
  {
    path: 'postar',
    loadComponent: () =>
      import('./layout/artigo-postar/artigo-postar.component').then(
        (m) => m.ArtigoPostarComponent,
      ),
    title: 'Publicar Artigo | Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'postar-vaga',
    loadComponent: () =>
      import('./layout/vagas-criar/vagas-criar.component').then(
        (m) => m.VagasCriarComponent,
      ),
    title: 'Publicar Vaga | Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: '**',
    loadComponent: () =>
      import('./paginas/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
    title: 'Página não encontrada | Angola Cables',
    data: {
      seo: {
        description: 'A página solicitada não foi encontrada no portal da Angola Cables.',
        noindex: true,
      },
    },
  },
];
