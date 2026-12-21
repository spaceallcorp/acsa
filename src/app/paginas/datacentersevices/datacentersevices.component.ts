import { Component } from '@angular/core';
import {
  CategoryPageConfig,
  CategoryShowcaseComponent,
} from '../../layout/category-showcase/category-showcase.component';

@Component({
  selector: 'app-datacentersevices',
  standalone: true,
  imports: [CategoryShowcaseComponent],
  templateUrl: './datacentersevices.component.html',
  styleUrl: './datacentersevices.component.css',
})
export class DatacentersevicesComponent {
  readonly config: CategoryPageConfig = {
    badge: { pt: 'Data Center', en: 'Data Center Services', fr: 'Services Data Center' },
    badgeIcon: 'server',
    heroImage: '/img/servicos/datacenter.webp',
    heroSrcset:
      '/img/servicos/datacenter-800.webp 800w, /img/servicos/datacenter.webp 1600w',
    titleLine1: {
      pt: 'Infra-estrutura de data center neutra e certificada',
      en: 'Carrier-neutral, certified data center facilities',
      fr: 'Infrastructures de data center neutres et certifiées',
    },
    titleHighlight: {
      pt: 'com interconexão global directa.',
      en: 'with direct global interconnection.',
      fr: 'avec interconnexion mondiale directe.',
    },
    subtext: {
      pt: 'Colocation de elevada disponibilidade, serviços geridos 24/7 e acesso directo aos cabos submarinos SACS, MONET e WACS nos data centers AngoNAP em Luanda e Fortaleza.',
      en: 'High-availability colocation, 24/7 managed infrastructure services, and direct subsea access to SACS, MONET, and WACS across AngoNAP facilities in Luanda and Fortaleza.',
      fr: 'Colocation haute disponibilité, services managés 24/7 et accès direct aux câbles SACS, MONET et WACS dans les data centers AngoNAP.',
    },
    tabs: [
      {
        id: 'colocation',
        label: { pt: 'Co-Location', en: 'Co-Location', fr: 'Colocation' },
        icon: 'server',
        bannerImage: '/img/servicos/angonap_service.webp',
        bannerPill: { pt: 'Colocation em Data Centers', en: 'Data Center Colocation', fr: 'Colocation Data Center' },
        kicker: { pt: 'Espaço, Energia & Interconexão', en: 'Space, Power & Interconnect', fr: 'Espace, Énergie & Interconnexion' },
        title: {
          pt: 'Aloje a sua infra-estrutura crítica com redundância de energia, climatização e segurança física',
          en: 'Host mission-critical hardware with redundant power, cooling, and physical security',
          fr: 'Hébergez vos équipements critiques avec énergie redondante, climatisation et sécurité physique',
        },
        highlights: [
          {
            pt: 'Racks partilhados, racks dedicados e jaulas privativas (cages) em data centers neutros de operadoras, directamente ligados aos principais IXPs e cabos submarinos.',
            en: 'Quarter racks, full cabinets, and private cages inside carrier-neutral facilities directly connected to major IXPs and subsea cable landing stations.',
            fr: 'Baies dédiées et cages privatives dans des data centers neutres directement reliés aux IXP et câbles sous-marins.',
          },
        ],
        industries: [
          { pt: 'Banca & Finanças', en: 'Banking & Finance', fr: 'Banque & Finance' },
          { pt: 'Operadores & ISPs', en: 'Carriers & ISPs', fr: 'Opérateurs & FAI' },
          { pt: 'CDNs & Cloud', en: 'CDNs & Cloud', fr: 'CDN & Cloud' },
          { pt: 'Empresas Críticas', en: 'Critical Enterprises', fr: 'Entreprises Critiques' },
        ],
        capabilities: [
          { pt: 'Energia redundante 2N com UPS e geradores preparados para operação contínua', en: '2N redundant power architecture with UPS and standby generators', fr: 'Alimentation redondante 2N avec onduleurs et groupes électrogènes' },
          { pt: 'Controlo de acesso biométrico, CCTV 24/7 e certificações ISO 27001 / ISO 22301', en: 'Biometric access control, 24/7 CCTV, and ISO 27001 / ISO 22301 compliance', fr: 'Contrôle d’accès biométrique, vidéosurveillance 24/7 et certifications ISO 27001 / 22301' },
          { pt: 'Cross-connects rápidos para operadores, nuvens públicas e pontos de troca de tráfego', en: 'Fast cross-connects to carriers, public clouds, and IXP ecosystems', fr: 'Cross-connects rapides vers opérateurs, clouds publics et IXP' },
        ],
        productRoute: '/product/colocation',
        accordionHeader: { pt: 'Infra-estrutura & Operação', en: 'Infrastructure & Operations', fr: 'Infrastructure & Exploitation' },
        accordions: [
          {
            title: { pt: 'Racks 42U, Partilhados & Cages Privativas', en: '42U Cabinets, Shared Racks & Private Cages', fr: 'Baies 42U, Partagées & Cages Privatives' },
            description: {
              pt: 'Flexibilidade total desde unidades U e quartos de rack até jaulas privativas e suites dedicadas para infra-estruturas de alta densidade.',
              en: 'Full footprint flexibility from single U units and quarter racks up to private cages and dedicated high-density suites.',
              fr: 'Flexibilité complète d’un simple U aux cages privatives et suites haute densité.',
            },
            bullets: [
              { pt: 'Racks 42U com alimentação dupla A+B', en: '42U cabinets with dual A+B power feeds', fr: 'Baies 42U avec double alimentation A+B' },
              { pt: 'Controlo de acesso biométrico e monitorização ambiental contínua', en: 'Biometric access control and continuous environmental telemetry', fr: 'Contrôle biométrique et télémétrie environnementale continue' },
            ],
          },
          {
            title: { pt: 'Interconexão & Remote Hands 24/7', en: 'Interconnection & 24/7 Remote Hands', fr: 'Interconnexion & Remote Hands 24/7' },
            description: {
              pt: 'Ligue os seus racks em minutos a múltiplos operadores, IXPs e nuvens públicas, com suporte físico especializado no local a qualquer hora.',
              en: 'Cross-connect your cabinets in minutes to carriers, IXPs, and public clouds with onsite engineering support available 24/7.',
              fr: 'Interconnectez vos baies aux opérateurs, IXP et clouds avec assistance sur site 24/7.',
            },
            bullets: [
              { pt: 'Cross-connects directos em fibra óptica dentro do ecossistema neutro', en: 'Direct fiber cross-connects inside a carrier-neutral hub', fr: 'Cross-connects fibre directs dans un hub neutre' },
              { pt: 'Serviço Remote Hands & Eyes disponível 24/7', en: '24/7 Remote Hands & Eyes engineering support', fr: 'Support Remote Hands & Eyes 24/7' },
            ],
          },
        ],
      },
      {
        id: 'managed-services',
        label: { pt: 'Managed Services', en: 'Managed Services', fr: 'Services Managés' },
        icon: 'cog',
        bannerImage: '/img/servicos/managed-services.jpg',
        bannerPill: { pt: 'Operação & Gestão Proactiva 24/7', en: '24/7 Proactive Infrastructure Management', fr: 'Exploitation Proactive 24/7' },
        kicker: { pt: 'Serviços Geridos de TI & Rede', en: 'Managed IT & Network Services', fr: 'Services Managés IT & Réseau' },
        title: {
          pt: 'Delegue a monitorização, manutenção e optimização da sua infra-estrutura a especialistas',
          en: 'Delegate monitoring, maintenance, and infrastructure optimization to certified engineers',
          fr: 'Confiez la supervision, la maintenance et l’optimisation de votre infrastructure à nos experts',
        },
        highlights: [
          {
            pt: 'A nossa equipa certificada gere equipamentos de rede, servidores, firewalls e ambientes cloud com processos alinhados à ISO 20000-1.',
            en: 'Our certified engineering teams operate network gear, servers, firewalls, and cloud workloads under ISO 20000-1 aligned processes.',
            fr: 'Nos ingénieurs certifiés opèrent équipements réseau, serveurs, pare-feu et cloud selon la norme ISO 20000-1.',
          },
        ],
        industries: [
          { pt: 'Grandes Empresas', en: 'Large Enterprises', fr: 'Grandes Entreprises' },
          { pt: 'Finanças & Seguros', en: 'Finance & Insurance', fr: 'Finance & Assurance' },
          { pt: 'Energia & Logística', en: 'Energy & Logistics', fr: 'Énergie & Logistique' },
        ],
        capabilities: [
          { pt: 'Monitorização proactiva 24/7 com resposta rápida a incidentes e gestão de SLAs', en: '24/7 proactive monitoring with rapid incident response and SLA tracking', fr: 'Supervision proactive 24/7 avec réponse rapide aux incidents' },
          { pt: 'Gestão de patches, actualizações de firmware, backups e hardening de segurança', en: 'Patch management, firmware lifecycle, backups, and security hardening', fr: 'Gestion des correctifs, mises à jour firmware et durcissement sécurité' },
          { pt: 'Relatórios executivos de desempenho, capacidade e disponibilidade', en: 'Executive reporting on performance, capacity planning, and uptime', fr: 'Rapports exécutifs de performance, capacité et disponibilité' },
        ],
        productRoute: '/product/managed_services',
        accordionHeader: { pt: 'Âmbito de Gestão', en: 'Management Scope', fr: 'Périmètre de Gestion' },
        accordions: [
          {
            title: { pt: 'Remote Hands & Operação de Data Center', en: 'Remote Hands & Data Center Operations', fr: 'Remote Hands & Opérations Data Center' },
            description: {
              pt: 'Intervenções físicas qualificadas no data center, incluindo instalação de hardware, cabeamento estruturado, substituições e inspecções visuais.',
              en: 'Certified onsite physical interventions covering rack mounting, structured cabling, hardware swaps, and visual diagnostics.',
              fr: 'Interventions physiques certifiées en data center : installation, câblage et remplacements matériels.',
            },
            bullets: [
              { pt: 'Atendimento presencial 24/7 sem deslocação da sua equipa', en: '24/7 onsite execution without dispatching your own staff', fr: 'Exécution sur site 24/7 sans déplacement de vos équipes' },
              { pt: 'Registo auditável e cumprimento rigoroso de procedimentos ISO', en: 'Auditable change logs aligned with ISO procedures', fr: 'Journaux auditables conformes aux procédures ISO' },
            ],
          },
          {
            title: { pt: 'NOC 24/7 & Gestão de Rede e Segurança', en: '24/7 NOC & Network/Security Management', fr: 'NOC 24/7 & Gestion Réseau/Sécurité' },
            description: {
              pt: 'Administração proactiva de routers, switches, firewalls, servidores e sistemas operativos com gestão de incidentes e planeamento de capacidade.',
              en: 'Proactive administration of routers, switches, firewalls, servers, and OS layers with incident management and capacity planning.',
              fr: 'Administration proactive des routeurs, commutateurs, pare-feu et serveurs avec gestion d’incidents.',
            },
            bullets: [
              { pt: 'Ponto único de contacto (SPOC) com equipa multidisciplinar', en: 'Single point of contact (SPOC) backed by multidisciplinary engineers', fr: 'Point de contact unique (SPOC) avec équipe multidisciplinaire' },
              { pt: 'Redução de custos operacionais e mitigação de risco operacional', en: 'Lower operational overhead and reduced downtime risk', fr: 'Réduction des coûts opérationnels et des risques d’interruption' },
            ],
          },
        ],
      },
      {
        id: 'facilities',
        label: { pt: 'AngoNAP', en: 'AngoNAP', fr: 'AngoNAP' },
        icon: 'location',
        bannerImage: '/img/datacenter-1.webp',
        bannerPill: { pt: 'Luanda & Fortaleza — Ecossistema Conectado', en: 'Luanda & Fortaleza — Connected Ecosystem', fr: 'Luanda & Fortaleza — Écosystème Connecté' },
        kicker: { pt: 'Infra-estrutura Proprietária', en: 'Proprietary Facilities', fr: 'Infrastructures Propriétaires' },
        title: {
          pt: 'Data centers estrategicamente posicionados nas duas margens do Atlântico Sul',
          en: 'Strategically positioned data centers bridging both sides of the South Atlantic',
          fr: 'Data centers stratégiquement positionnés de part et d’autre de l’Atlantique Sud',
        },
        highlights: [
          {
            pt: 'Os data centers AngoNAP em Luanda e Fortaleza funcionam como hubs digitais neutros que ligam directamente África às Américas e Europa com latência mínima.',
            en: 'AngoNAP Luanda and AngoNAP Fortaleza operate as carrier-neutral digital hubs connecting Africa directly to the Americas and Europe with minimal latency.',
            fr: 'AngoNAP Luanda et Fortaleza agissent comme hubs numériques neutres reliant directement l’Afrique aux Amériques et à l’Europe.',
          },
        ],
        industries: [
          { pt: 'Hiperescaladores & CDNs', en: 'Hyperscalers & CDNs', fr: 'Hyperscalers & CDN' },
          { pt: 'Operadores Globais', en: 'Global Carriers', fr: 'Opérateurs Mondiaux' },
          { pt: 'Ecossistemas Digitais', en: 'Digital Ecosystems', fr: 'Écosystèmes Numériques' },
        ],
        capabilities: [
          { pt: 'Ligação directa às estações de amarração dos cabos submarinos SACS e MONET', en: 'Direct fiber integration into SACS and MONET submarine cable landing stations', fr: 'Connexion directe aux stations d’atterrissement SACS et MONET' },
          { pt: 'Presença de múltiplos operadores locais e internacionais no mesmo ecossistema', en: 'Rich density of local and international carriers inside one neutral ecosystem', fr: 'Forte densité d’opérateurs locaux et internationaux dans un hub neutre' },
          { pt: 'Arquitectura preparada para computação de alta densidade, Cloud e IA', en: 'Ready for high-density compute, sovereign cloud, and AI workloads', fr: 'Prêt pour le calcul haute densité, le cloud souverain et l’IA' },
        ],
        productRoute: '/datacenter',
        accordionHeader: { pt: 'Hubs Estratégicos', en: 'Strategic Hubs', fr: 'Hubs Stratégiques' },
        accordions: [
          {
            title: { pt: 'AngoNAP Luanda', en: 'AngoNAP Luanda', fr: 'AngoNAP Luanda' },
            description: {
              pt: 'Hub digital estratégico em Angola directamente ligado à estação de amarração do cabo submarino SACS e ao Angonix, servindo empresas, banca e operadoras da região.',
              en: 'Strategic digital hub in Angola directly connected to the SACS cable landing station and Angonix, serving regional enterprises, banks, and carriers.',
              fr: 'Hub numérique stratégique en Angola relié directement au câble SACS et à Angonix.',
            },
            bullets: [
              { pt: 'Acesso imediato ao ponto de troca de tráfego Angonix', en: 'Direct reach to the Angonix Internet Exchange Point', fr: 'Accès direct au point d’échange Angonix' },
              { pt: 'Infra-estrutura de alta disponibilidade preparada para Cloud e IA', en: 'High-availability facility ready for sovereign Cloud and AI', fr: 'Infrastructure haute disponibilité prête pour Cloud et IA' },
            ],
          },
          {
            title: { pt: 'AngoNAP Fortaleza', en: 'AngoNAP Fortaleza', fr: 'AngoNAP Fortaleza' },
            description: {
              pt: 'Data center no Brasil onde convergem os cabos submarinos SACS e MONET, oferecendo conectividade directa à América Latina, EUA e África.',
              en: 'Data center facility in Brazil where SACS and MONET converge, providing direct low-latency reach across Latin America, the US, and Africa.',
              fr: 'Data center au Brésil où convergent SACS et MONET vers l’Amérique latine, les USA et l’Afrique.',
            },
            bullets: [
              { pt: 'Ligação directa ao IX.br Fortaleza e ecossistema de CDNs/nuvens', en: 'Direct interconnect to IX.br Fortaleza and CDN/cloud ecosystems', fr: 'Interconnexion directe à IX.br Fortaleza et aux CDN/clouds' },
              { pt: 'Infra-estrutura certificada de alta disponibilidade', en: 'Certified high-availability data center infrastructure', fr: 'Infrastructure de data center certifiée haute disponibilité' },
            ],
          },
        ],
      },
    ],
  };
}
