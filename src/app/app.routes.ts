import { Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { SignupComponent } from './paginas/signup/signup.component';
import { IndicadorComponent } from './paginas/indicador/indicador.component';
import { AgenteComponent } from './paginas/agente/agente.component';
import { DatacenterComponent } from './paginas/datacenter/datacenter.component';
import { Angonap2Component } from './paginas/angonap2/angonap2.component';
import { AcercaComponent } from './paginas/acerca/acerca.component';
import { EventosAcComponent } from './paginas/eventos-ac/eventos-ac.component';
import { BlogComponent } from './paginas/blog/blog.component';
import { ArtigoComponent } from './templates/artigo/artigo.component';
import { ConectividadeComponent } from './paginas/conectividade/conectividade.component';
import { CloudservicesComponent } from './paginas/cloudservices/cloudservices.component';
import { DatacentersevicesComponent } from './paginas/datacentersevices/datacentersevices.component';
import { SegurancaComponent } from './paginas/seguranca/seguranca.component';
import { NoticiasComponent } from './paginas/noticias/noticias.component';
import { ContactoComponent } from './paginas/contacto/contacto.component';
import { RecrutamentoComponent } from './paginas/recrutamento/recrutamento.component';
import { VirtualizacaoComponent } from './paginas/virtualizacao/virtualizacao.component';
import { ErpComponent } from './paginas/erp/erp.component';
import { TrustCenterComponent } from './paginas/trust-center/trust-center.component';
import { IptransitComponent } from './dummy/artigos/iptransit/iptransit.component';
import { CibersecComponent } from './dummy/artigos/cibersec/cibersec.component';
import { Cloud2MontagemComponent } from './dummy/artigos/cloud2-montagem/cloud2-montagem.component';
import { DashboardComponent } from './paginas/dashboard/dashboard.component';
import { ProductDetailComponent } from './layout/product-detail/product-detail.component';
import { productResolver } from './resolvers/produtc-resolver';
import { LoginComponent } from './paginas/login/login.component';
import { AuthGuard } from './guards/auth.guards';

export const routes: Routes = [
  {
    path: '',
    component: InicioComponent,
    title: 'Angola Cables | Conectividade, Cloud e Data Center',
    data: {
      seo: {
        description:
          'A Angola Cables é um operador global de telecomunicações com cabo submarino SACS, data centers, cloud, cibersegurança e soluções de conectividade para empresas.',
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
    component: AcercaComponent,
    title: 'Sobre Nós - Angola Cables',
    data: {
      seo: {
        description:
          'Conheça a Angola Cables: operador de telecomunicações com sede em Luanda, cabo submarino SACS e presença em África, Brasil e Estados Unidos.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'conta',
    component: SignupComponent,
    title: 'Criar Conta - Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'indicador',
    component: IndicadorComponent,
    title: 'Indicadores - Angola Cables',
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
    component: AgenteComponent,
    title: 'Seja um Agente - Angola Cables',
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
    component: DatacenterComponent,
    title: 'Data Center - Angola Cables',
    data: {
      seo: {
        description:
          'Infraestrutura de data center neutra e certificada da Angola Cables, com alta disponibilidade, segurança física e conectividade internacional.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'angonap2',
    component: Angonap2Component,
    title: 'AngoNAP Fortaleza - Angola Cables',
    data: {
      seo: {
        description:
          'AngoNAP Fortaleza: ponto de troca de tráfego (IXP) neutro que interliga operadores, provedores de cloud e redes de conteúdo.',
        type: 'service',
      },
    },
  },
  {
    path: 'eventos',
    component: EventosAcComponent,
    title: 'Eventos - Angola Cables',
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
    component: BlogComponent,
    title: 'Blog - Angola Cables',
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
    component: ArtigoComponent,
    title: 'Artigo - Angola Cables',
    data: {
      seo: {
        description:
          'Artigos técnicos e novidades da Angola Cables sobre conectividade, cloud e cibersegurança.',
        type: 'article',
      },
    },
  },
  {
    path: 'conectividade',
    component: ConectividadeComponent,
    title: 'Conectividade - Angola Cables',
    data: {
      seo: {
        description:
          'Soluções de conectividade internacional: IP Transit, circuitos privados, remote peering e acesso direto à Internet com redundância e SLA.',
        type: 'service',
      },
    },
  },
  {
    path: 'cloud',
    component: CloudservicesComponent,
    title: 'Cloud Services - Angola Cables',
    data: {
      seo: {
        description:
          'Serviços de cloud híbrida, computação, armazenamento e recuperação de desastres com presença em Angola, Brasil e Estados Unidos.',
        image: '/img/banner-cloud-2.jpg',
        type: 'service',
      },
    },
  },
  {
    path: 'data-center',
    component: DatacentersevicesComponent,
    title: 'Serviços de Data Center - Angola Cables',
    data: {
      seo: {
        description:
          'Colocation, interconexão e serviços geridos nos data centers Tier III da Angola Cables em Luanda, Fortaleza e Miami.',
        type: 'service',
      },
    },
  },
  {
    path: 'seguranca',
    component: SegurancaComponent,
    title: 'Cibersegurança - Angola Cables',
    data: {
      seo: {
        description:
          'Proteção de infraestruturas e aplicações com Anti-DDoS, proteção de DNS, WAF e serviços de segurança geridos.',
        image: '/img/cyber.png',
        type: 'service',
      },
    },
  },
  {
    path: 'noticias',
    component: NoticiasComponent,
    title: 'Notícias - Angola Cables',
    data: {
      seo: {
        description:
          'Últimas notícias, anúncios e novidades da Angola Cables e do setor das telecomunicações.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'contacto',
    component: ContactoComponent,
    title: 'Contacto - Angola Cables',
    data: {
      seo: {
        description:
          'Fale com a equipa da Angola Cables: apoio comercial, suporte técnico e informações gerais.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'recrutamento',
    component: RecrutamentoComponent,
    title: 'Recrutamento - Angola Cables',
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
    component: VirtualizacaoComponent,
    title: 'Virtualização - Angola Cables',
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
    component: ErpComponent,
    title: 'Cloud2ERP - Angola Cables',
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
    component: TrustCenterComponent,
    title: 'Trust Center - Angola Cables',
    data: {
      seo: {
        description:
          'Certificações, políticas de segurança, privacidade e conformidade da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'artigos/ip-transit-chave',
    component: IptransitComponent,
    title: 'IP Transit: o que é e como escolher - Angola Cables',
    data: {
      seo: {
        description:
          'Guia sobre IP Transit: como funciona, que critérios considerar e por que a redundância de rotas é essencial.',
        image: '/img/banner-iptransit.jpg',
        type: 'article',
      },
    },
  },
  {
    path: 'artigos/ciberseguranca',
    component: CibersecComponent,
    title: 'Cibersegurança para redes empresariais - Angola Cables',
    data: {
      seo: {
        description:
          'Boas práticas de cibersegurança para proteger redes e aplicações empresariais contra ataques e indisponibilidade.',
        image: '/img/cybersecurity-2.jpg',
        type: 'article',
      },
    },
  },
  {
    path: 'artigos/cloud2-como-montar',
    component: Cloud2MontagemComponent,
    title: 'Cloud2Africa: como montar sua cloud - Angola Cables',
    data: {
      seo: {
        description:
          'Passo a passo para implementar uma infraestrutura cloud com a plataforma Cloud2Africa da Angola Cables.',
        image: '/img/banner-cloud-2.jpg',
        type: 'article',
      },
    },
  },
  {
    path: 'mkt-proibido',
    component: DashboardComponent,
    title: 'Marketing - Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    title: 'Dashboard - Angola Cables',
    canActivate: [AuthGuard.canActivate],
    data: { seo: { noindex: true } },
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login - Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'product/:id',
    component: ProductDetailComponent,
    resolve: {
      productName: productResolver,
    },
    title: 'Produtos - Angola Cables',
    data: {
      seo: {
        description:
          'Conheça em detalhe as soluções de conectividade, cloud, data center e cibersegurança da Angola Cables.',
        type: 'product',
      },
    },
  },
  {
    path: 'privacy-policies',
    loadComponent: () =>
      import('./paginas/privacy-policies/privacy-policies.component').then(
        (m) => m.PrivacyPoliciesComponent,
      ),
    title: 'Políticas de Privacidade - Angola Cables',
    data: {
      seo: {
        description: 'Política de privacidade e tratamento de dados pessoais da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'cookies-policies',
    loadComponent: () =>
      import('./paginas/politicas-cookies/politicas-cookies.component').then(
        (m) => m.PoliticasCookiesComponent,
      ),
    title: 'Políticas de Cookies - Angola Cables',
    data: {
      seo: {
        description: 'Política de utilização de cookies no site da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'politicas-cont-negocios',
    loadComponent: () =>
      import('./paginas/politicas-cont-negocios/politicas-cont-negocios.component').then(
        (m) => m.PoliticasContNegociosComponent,
      ),
    title: 'Políticas de Continuidade de Negócios - Angola Cables',
    data: {
      seo: {
        description:
          'Política de continuidade de negócios e recuperação de desastres da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'politicas-contrat',
    loadComponent: () =>
      import('./paginas/politicas-contrat/politicas-contrat.component').then(
        (m) => m.PoliticasContratComponent,
      ),
    title: 'Políticas de Contratação - Angola Cables',
    data: {
      seo: {
        description:
          'Política de aquisição e relacionamento com fornecedores da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'politicas-id-dued',
    loadComponent: () =>
      import('./paginas/politicas-id-duediligence/politicas-id-duediligence.component').then(
        (m) => m.PoliticasIdDuediligenceComponent,
      ),
    title: 'Políticas de Due Diligence - Angola Cables',
    data: {
      seo: {
        description:
          'Política de identificação, aceitação e due diligence de clientes e parceiros.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'politicas-seginf',
    loadComponent: () =>
      import('./paginas/politicas-seginf/politicas-seginf.component').then(
        (m) => m.PoliticasSeginfComponent,
      ),
    title: 'Políticas de Segurança da Informação - Angola Cables',
    data: {
      seo: {
        description:
          'Política de segurança da informação para fornecedores e prestadores de serviços.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'sgi',
    loadComponent: () =>
      import('./paginas/sgi/sgi.component').then((m) => m.SgiComponent),
    title: 'SGI - Angola Cables',
    data: {
      seo: {
        description: 'Política do Sistema de Gestão Integrado da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'anti',
    loadComponent: () =>
      import('./paginas/anti/anti.component').then((m) => m.AntiComponent),
    title: 'Política Anti-Suborno - Angola Cables',
    data: {
      seo: {
        description: 'Política anticorrupção e anti-suborno da Angola Cables.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'community-lists',
    loadComponent: () =>
      import('./paginas/community-lists/community-lists.component').then(
        (m) => m.CommunityListsComponent,
      ),
    title: 'Community Lists - Angola Cables',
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
    title: 'Artigos - Angola Cables',
    data: {
      seo: {
        description:
          'Guias e artigos técnicos sobre IP Transit, cibersegurança, cloud e infraestrutura de rede.',
        type: 'webpage',
      },
    },
  },
  {
    path: 'artigo/:id',
    loadComponent: () =>
      import('./layout/artigo/artigo.component').then((m) => m.ArtigoComponent),
    title: 'Artigo - Angola Cables',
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
    title: 'Publicar Artigo - Angola Cables',
    data: { seo: { noindex: true } },
  },
  {
    path: 'postar-vaga',
    loadComponent: () =>
      import('./layout/vagas-criar/vagas-criar.component').then(
        (m) => m.VagasCriarComponent,
      ),
    title: 'Publicar Vaga - Angola Cables',
    data: { seo: { noindex: true } },
  },
];
