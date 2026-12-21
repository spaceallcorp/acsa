import { Component } from '@angular/core';
import {
  CategoryPageConfig,
  CategoryShowcaseComponent,
} from '../../layout/category-showcase/category-showcase.component';

@Component({
  selector: 'app-conectividade',
  standalone: true,
  imports: [CategoryShowcaseComponent],
  templateUrl: './conectividade.component.html',
  styleUrl: './conectividade.component.css',
})
export class ConectividadeComponent {
  readonly config: CategoryPageConfig = {
    badge: { pt: 'Conectividade', en: 'Connectivity', fr: 'Connectivité' },
    badgeIcon: 'world',
    heroImage: '/img/servicos/cabelhaco-servicos.webp',
    heroSrcset:
      '/img/servicos/cabelhaco-servicos-800.webp 800w, /img/servicos/cabelhaco-servicos.webp 1536w',
    titleLine1: {
      pt: 'Acesso rápido e resiliente às principais',
      en: 'High-speed, resilient access to the world’s',
      fr: 'Un accès rapide et résilient aux principaux',
    },
    titleHighlight: {
      pt: 'redes e hubs digitais globais.',
      en: 'leading networks and digital hubs.',
      fr: 'réseaux et hubs numériques mondiaux.',
    },
    subtext: {
      pt: 'Soluções de conectividade submarina e terrestre sobre os cabos SACS, MONET e WACS, desenhadas para operadores, ISPs e empresas de missão crítica em África, Américas e Europa.',
      en: 'Subsea and terrestrial network solutions over SACS, MONET, and WACS, engineered for carriers, ISPs, and mission-critical enterprises across Africa, the Americas, and Europe.',
      fr: 'Solutions de connectivité sous-marine et terrestre via SACS, MONET et WACS, conçues pour opérateurs, FAI et entreprises critiques en Afrique, Amériques et Europe.',
    },
    tabs: [
      {
        id: 'ip-transit',
        label: { pt: 'IP Transit', en: 'IP Transit', fr: 'IP Transit' },
        icon: 'world',
        bannerImage: '/img/banner-iptransit-fix.webp',
        bannerPill: {
          pt: 'Backbone Global & Rotas Atlânticas',
          en: 'Global Backbone & Atlantic Routes',
          fr: 'Backbone Mondial & Routes Atlantiques',
        },
        kicker: { pt: 'Trânsito IP Wholesale & Enterprise', en: 'Wholesale & Enterprise IP Transit', fr: 'Transit IP Wholesale & Entreprise' },
        title: {
          pt: 'Ligue a sua rede à Internet global com baixa latência via SACS, MONET e WACS',
          en: 'Connect your network to the global Internet with low latency via SACS, MONET & WACS',
          fr: 'Connectez votre réseau à l’Internet mondial à faible latence via SACS, MONET et WACS',
        },
        highlights: [
          {
            pt: 'Acesso directo a múltiplos cabos submarinos e aos maiores IXPs internacionais, garantindo redundância automática e desempenho consistente para operadores e empresas.',
            en: 'Direct access to multiple submarine cable systems and leading international IXPs, delivering automatic redundancy and consistent throughput for carriers and enterprises.',
            fr: 'Accès direct à plusieurs câbles sous-marins et aux principaux IXP internationaux, assurant redondance automatique et performance constante.',
          },
        ],
        industries: [
          { pt: 'Operadores & ISPs', en: 'Carriers & ISPs', fr: 'Opérateurs & FAI' },
          { pt: 'CDNs & OTTs', en: 'CDNs & OTTs', fr: 'CDN & OTT' },
          { pt: 'Sector Financeiro', en: 'Financial Sector', fr: 'Secteur Financier' },
          { pt: 'Oil & Gas', en: 'Energy, Oil & Gas', fr: 'Énergie & Pétrole' },
        ],
        capabilities: [
          {
            pt: 'Rotas directas África–Américas pelo cabo submarino SACS com menor latência do Atlântico Sul',
            en: 'Direct Africa–Americas routing via SACS with the lowest South Atlantic latency',
            fr: 'Routage direct Afrique–Amériques via SACS avec la latence la plus faible de l’Atlantique Sud',
          },
          {
            pt: 'Sessões BGP completas (IPv4 e IPv6) com suporte a comunidades BGP e RPKI',
            en: 'Full BGP routing tables (IPv4 & IPv6) with BGP communities and RPKI validation',
            fr: 'Tables BGP complètes (IPv4 & IPv6) avec communautés BGP et validation RPKI',
          },
          {
            pt: 'Monitorização proactiva 24/7 pelo NOC Angola Cables com SLA até 99,95%',
            en: '24/7 proactive Angola Cables NOC monitoring backed by up to 99.95% SLA',
            fr: 'Supervision proactive 24/7 par le NOC Angola Cables avec SLA jusqu’à 99,95 %',
          },
          {
            pt: 'Escalabilidade rápida de 1 Gbps até múltiplos de 100 Gbps com protecção Anti-DDoS opcional',
            en: 'Rapid scaling from 1 Gbps to multiples of 100 Gbps with optional Anti-DDoS scrubbing',
            fr: 'Montée en charge rapide de 1 Gbps à plusieurs 100 Gbps avec protection Anti-DDoS en option',
          },
        ],
        productRoute: '/product/ip_transit',
        accordionHeader: { pt: 'Arquitectura & Benefícios Técnicos', en: 'Technical Architecture & Tiers', fr: 'Architecture Technique' },
        accordions: [
          {
            title: { pt: 'Rotas Redundantes no Atlântico', en: 'Redundant Atlantic Routing', fr: 'Routage Atlantique Redondant' },
            description: {
              pt: 'A rede AS37468 interliga pontos de presença em Angola, Brasil, EUA, Europa e África do Sul, evitando gargalos regionais e oferecendo failover automático.',
              en: 'The AS37468 backbone interconnects PoPs across Angola, Brazil, the US, Europe, and South Africa, eliminating regional bottlenecks with automatic failover.',
              fr: 'Le backbone AS37468 relie les PoP en Angola, Brésil, États-Unis, Europe et Afrique du Sud avec basculement automatique.',
            },
            bullets: [
              { pt: 'Peering directo com provedores de conteúdo e hiperescaladores globais', en: 'Direct peering with global content providers and hyperscalers', fr: 'Peering direct avec les grands fournisseurs de contenu et hyperscalers' },
              { pt: 'Modelos de facturação fixo ou burstable (95th percentile)', en: 'Flat-rate or burstable (95th percentile) billing models', fr: 'Facturation forfaitaire ou burstable (95e centile)' },
              { pt: 'Suporte nativo a IPv6 e mitigação DDoS integrada sob demanda', en: 'Native IPv6 support and optional integrated DDoS mitigation', fr: 'Prise en charge native IPv6 et atténuation DDoS en option' },
            ],
          },
          {
            title: { pt: 'Interligação com IXPs Globais', en: 'Global IXP Interconnect', fr: 'Interconnexion IXP Mondiale' },
            description: {
              pt: 'Conectividade optimizada para Angonix, IX.br, DE-CIX, LINX, Equinix IX e NAP of the Americas, mantendo o tráfego regional e internacional com menos saltos.',
              en: 'Optimized reach to Angonix, IX.br, DE-CIX, LINX, Equinix IX, and NAP of the Americas, keeping regional and global traffic on shorter paths.',
              fr: 'Accès optimisé vers Angonix, IX.br, DE-CIX, LINX, Equinix IX et NAP of the Americas.',
            },
            bullets: [
              { pt: 'Menor número de saltos AS (AS-Path optimizado)', en: 'Shorter AS-Path for faster application delivery', fr: 'AS-Path réduit pour des applications plus rapides' },
              { pt: 'Looking Glass e monitorização de latência em tempo real', en: 'Live Looking Glass and real-time latency telemetry', fr: 'Looking Glass et télémétrie de latence en temps réel' },
            ],
          },
        ],
      },
      {
        id: 'iplc',
        label: { pt: 'IPLC', en: 'IPLC', fr: 'IPLC' },
        icon: 'git-branch',
        bannerImage: '/img/servicos/transporte.jpeg',
        bannerPill: {
          pt: 'Circuito Privado Internacional Dedicado',
          en: 'Dedicated International Private Circuit',
          fr: 'Circuit Privé International Dédié',
        },
        kicker: { pt: 'Transporte Ponto-a-Ponto', en: 'Point-to-Point Transport', fr: 'Transport Point-à-Point' },
        title: {
          pt: 'Circuitos dedicados internacionais com privacidade total e largura de banda garantida',
          en: 'Dedicated international point-to-point circuits with full privacy and guaranteed bandwidth',
          fr: 'Circuits internationaux dédiés point à point avec confidentialité totale et bande passante garantie',
        },
        highlights: [
          {
            pt: 'Interligue sedes, filiais e data centers entre continentes com capacidade exclusiva, isolamento completo de tráfego e desempenho determinístico.',
            en: 'Interconnect headquarters, branches, and data centers across continents with dedicated capacity, complete traffic isolation, and deterministic latency.',
            fr: 'Reliez sièges, filiales et data centers intercontinentaux avec capacité dédiée et isolation complète du trafic.',
          },
        ],
        industries: [
          { pt: 'Banca & Seguros', en: 'Banking & Insurance', fr: 'Banque & Assurance' },
          { pt: 'Petróleo & Gás', en: 'Oil & Gas', fr: 'Pétrole & Gaz' },
          { pt: 'Multinacionais', en: 'Multinationals', fr: 'Multinationales' },
          { pt: 'Operadores Telecom', en: 'Telecom Carriers', fr: 'Opérateurs Télécom' },
        ],
        capabilities: [
          { pt: 'Capacidade dedicada 1:1 sem partilha de banda com terceiros', en: '1:1 uncontended dedicated capacity with zero bandwidth sharing', fr: 'Capacité dédiée 1:1 sans partage de bande passante' },
          { pt: 'Baixa latência fim-a-fim entre Luanda, Fortaleza, São Paulo, Miami, Lisboa e Londres', en: 'Ultra-low end-to-end latency across Luanda, Fortaleza, São Paulo, Miami, Lisbon & London', fr: 'Très faible latence entre Luanda, Fortaleza, São Paulo, Miami, Lisbonne et Londres' },
          { pt: 'Opções de protecção de rota e restauração rápida sobre múltiplos sistemas submarinos', en: 'Route protection and rapid restoration across multiple subsea systems', fr: 'Protection de route et restauration rapide sur plusieurs systèmes sous-marins' },
        ],
        productRoute: '/product/international_private_leased_circuit',
        accordionHeader: { pt: 'Especificações de Transporte', en: 'Transport Specifications', fr: 'Spécifications de Transport' },
        accordions: [
          {
            title: { pt: 'Transporte Camada 2 Dedicado', en: 'Dedicated Layer 2 Transport', fr: 'Transport Couche 2 Dédié' },
            description: {
              pt: 'Circuito ponto-a-ponto totalmente transparente a protocolos, mantendo o isolamento físico/lógico completo e controlo total sobre o endereçamento corporativo.',
              en: 'Protocol-transparent point-to-point transport preserving complete physical/logical isolation and full enterprise addressing control.',
              fr: 'Transport point-à-point transparent aux protocoles avec isolation complète du trafic.',
            },
            bullets: [
              { pt: 'Suporte nativo a VLANs corporativas e encriptação própria do cliente', en: 'Native enterprise VLAN transparency and customer-managed encryption', fr: 'Transparence VLAN native et chiffrement géré par le client' },
              { pt: 'Ideal para conformidade bancária e replicação síncrona de dados', en: 'Ideal for banking compliance and real-time data replication', fr: 'Idéal pour la conformité bancaire et la réplication temps réel' },
            ],
          },
          {
            title: { pt: 'Capacidades Ethernet & OTN (100M – 100G)', en: 'Ethernet & OTN Capacities (100M – 100G)', fr: 'Capacités Ethernet & OTN (100M – 100G)' },
            description: {
              pt: 'Entregue via interfaces Ethernet ou OTN com largura de banda dedicada e opções de protecção automática sobre múltiplos cabos submarinos.',
              en: 'Delivered over Ethernet or OTN interfaces with guaranteed dedicated capacity and optional multi-cable restoration.',
              fr: 'Livré sur interfaces Ethernet ou OTN avec bande passante dédiée garantie.',
            },
            bullets: [
              { pt: 'Escalável de 100 Mbps a 10G / 100G dedicado', en: 'Scalable from 100 Mbps to dedicated 10G / 100G waves', fr: 'Évolutif de 100 Mbps à 10G / 100G dédiés' },
              { pt: 'Latência previsível entre África, Américas e Europa', en: 'Deterministic latency across Africa, the Americas, and Europe', fr: 'Latence déterministe entre Afrique, Amériques et Europe' },
            ],
          },
        ],
      },
      {
        id: 'remote-peering',
        label: { pt: 'Remote Peering', en: 'Remote Peering', fr: 'Remote Peering' },
        icon: 'social',
        bannerImage: '/img/servicos/remote-peering.jpeg',
        bannerPill: { pt: 'Acesso Remoto a IXPs Globais', en: 'Remote Global IXP Access', fr: 'Accès Distant aux IXP Mondiaux' },
        kicker: { pt: 'Interconexão IXP Simplificada', en: 'Simplified IXP Interconnection', fr: 'Interconnexion IXP Simplifiée' },
        title: {
          pt: 'Faça peering nos maiores IXPs mundiais sem custos de presença física',
          en: 'Peer at the world’s largest IXPs without physical infrastructure overhead',
          fr: 'Échangez du trafic sur les plus grands IXP mondiaux sans présence physique',
        },
        highlights: [
          {
            pt: 'Aceda remotamente a múltiplos Internet Exchange Points em África, Europa e Américas através de uma única porta física no backbone Angola Cables.',
            en: 'Reach multiple Internet Exchange Points across Africa, Europe, and the Americas over a single physical port on the Angola Cables backbone.',
            fr: 'Accédez à plusieurs IXP en Afrique, Europe et Amériques via un seul port physique.',
          },
        ],
        industries: [
          { pt: 'ISPs Regionais', en: 'Regional ISPs', fr: 'FAI Régionaux' },
          { pt: 'Provedores de Conteúdo', en: 'Content Providers', fr: 'Fournisseurs de Contenu' },
          { pt: 'Gaming & Streaming', en: 'Gaming & Streaming', fr: 'Jeux & Streaming' },
        ],
        capabilities: [
          { pt: 'Redução imediata dos custos de trânsito IP ao trocar tráfego directamente em IXPs', en: 'Immediate IP Transit cost reduction via direct IXP traffic exchange', fr: 'Réduction immédiate des coûts de transit IP' },
          { pt: 'Activação rápida sem necessidade de hardware remoto ou contratos locais de colocation', en: 'Fast turn-up with zero remote hardware or local colocation contracts', fr: 'Activation rapide sans matériel distant ni colocation locale' },
          { pt: 'Acesso a IX.br, Angonix, DE-CIX, LINX, Equinix IX e NAP of the Americas', en: 'Reach IX.br, Angonix, DE-CIX, LINX, Equinix IX & NAP of the Americas', fr: 'Accès à IX.br, Angonix, DE-CIX, LINX, Equinix IX et NAP of the Americas' },
        ],
        productRoute: '/product/remote_peering',
        accordionHeader: { pt: 'Arquitectura de Peering', en: 'Peering Architecture', fr: 'Architecture de Peering' },
        accordions: [
          {
            title: { pt: 'Acesso Multi-IXP por Porta Única', en: 'Single-Port Multi-IXP Access', fr: 'Accès Multi-IXP par Port Unique' },
            description: {
              pt: 'Consolide ligações a múltiplos Internet Exchange Points globais através de uma única porta física no backbone da Angola Cables.',
              en: 'Consolidate reach to multiple global Internet Exchange Points through a single physical port on the Angola Cables backbone.',
              fr: 'Consolidez l’accès à plusieurs IXP mondiaux sur un seul port physique.',
            },
            bullets: [
              { pt: 'Acesso simultâneo a IXPs em África, Europa e Américas', en: 'Simultaneous reach to IXPs across Africa, Europe, and the Americas', fr: 'Accès simultané aux IXP d’Afrique, Europe et Amériques' },
              { pt: 'Elimina custos de colocation e hardware em cada cidade', en: 'Eliminates remote colocation and router CAPEX per city', fr: 'Élimine les coûts de colocation et matériel dans chaque ville' },
            ],
          },
          {
            title: { pt: 'Provisionamento Ágil via VLAN', en: 'Rapid VLAN Provisioning', fr: 'Provisionnement Rapide via VLAN' },
            description: {
              pt: 'Adicione novos IXPs rapidamente através de VLANs dedicadas sem novas obras de fibra, optimizando a entrega de vídeo, cloud e gaming.',
              en: 'Turn up new IXPs rapidly via dedicated VLANs without new fiber builds, improving video, cloud, and gaming performance.',
              fr: 'Ajoutez rapidement de nouveaux IXP via VLAN dédiés sans nouveaux travaux fibre.',
            },
            bullets: [
              { pt: 'Activação remota em dias sobre a porta existente', en: 'Remote turn-up in days on top of your existing port', fr: 'Activation distante en quelques jours sur votre port existant' },
              { pt: 'Melhoria directa na latência para conteúdo e plataformas digitais', en: 'Direct latency improvement for content and digital platforms', fr: 'Latence améliorée pour les contenus et plateformes numériques' },
            ],
          },
        ],
      },
      {
        id: 'dia',
        label: { pt: 'DIA', en: 'DIA', fr: 'DIA' },
        icon: 'receiver',
        bannerImage: '/img/servicos/dia.webp',
        bannerPill: { pt: 'Internet Empresarial Dedicada', en: 'Dedicated Enterprise Internet', fr: 'Internet Entreprise Dédié' },
        kicker: { pt: 'Direct Internet Access', en: 'Direct Internet Access', fr: 'Direct Internet Access' },
        title: {
          pt: 'Internet corporativa dedicada, simétrica e monitorizada 24/7',
          en: 'Dedicated symmetrical enterprise Internet with 24/7 proactive SLA',
          fr: 'Internet d’entreprise dédié, symétrique et supervisé 24/7',
        },
        highlights: [
          {
            pt: 'Ligação dedicada de alta fiabilidade com IP público fixo, banda simétrica 1:1 e acesso directo ao backbone internacional da Angola Cables.',
            en: 'High-reliability dedicated connectivity with static IP addresses, 1:1 symmetrical bandwidth, and direct access to Angola Cables’ international backbone.',
            fr: 'Connectivité dédiée fiable avec IP fixe, bande symétrique 1:1 et accès direct au backbone international.',
          },
        ],
        industries: [
          { pt: 'Empresas & Corporativo', en: 'Enterprise & Corporate', fr: 'Entreprises' },
          { pt: 'Finanças & Banca', en: 'Finance & Banking', fr: 'Finance & Banque' },
          { pt: 'Sector Público', en: 'Public Sector', fr: 'Secteur Public' },
          { pt: 'Educação & Saúde', en: 'Education & Healthcare', fr: 'Éducation & Santé' },
        ],
        capabilities: [
          { pt: 'Largura de banda 100% dedicada e simétrica (download = upload)', en: '100% dedicated symmetrical bandwidth (download = upload)', fr: 'Bande passante 100 % dédiée et symétrique' },
          { pt: 'Bloco de endereços IPv4/IPv6 estáticos para serviços corporativos e VPNs', en: 'Static IPv4/IPv6 addressing for corporate services and VPNs', fr: 'Adresses IPv4/IPv6 statiques pour services d’entreprise et VPN' },
          { pt: 'Suporte técnico especializado e SLA empresarial com redundância opcional', en: 'Dedicated technical support and enterprise SLA with optional dual-homing', fr: 'Support dédié et SLA entreprise avec redondance en option' },
        ],
        productRoute: '/product/direct_internet_access_dia',
        accordionHeader: { pt: 'Níveis de Entrega', en: 'Delivery Options', fr: 'Options de Livraison' },
        accordions: [
          {
            title: { pt: 'Acesso Dedicado em Fibra (Standard)', en: 'Dedicated Fiber Access (Standard)', fr: 'Accès Fibre Dédié (Standard)' },
            description: {
              pt: 'Ligação simétrica dedicada 1:1 entregue directamente nas instalações do cliente com IP fixo e acesso directo ao backbone internacional.',
              en: 'Uncontended 1:1 symmetrical connectivity delivered directly to customer premises with static IPs and international backbone reach.',
              fr: 'Connectivité symétrique dédiée 1:1 livrée directement sur site avec IP fixe.',
            },
            bullets: [
              { pt: 'Capacidades de 10 Mbps até 10 Gbps+', en: 'Capacities from 10 Mbps up to 10 Gbps+', fr: 'Capacités de 10 Mbps à 10 Gbps+' },
              { pt: 'Qualidade de serviço garantida para voz, vídeo e SaaS corporativo', en: 'Guaranteed QoS for enterprise voice, video, and SaaS workloads', fr: 'QoS garantie pour la voix, la vidéo et les applications SaaS' },
            ],
          },
          {
            title: { pt: 'Entrega Redundante Dual-Homed', en: 'Protected Dual-Homed Delivery', fr: 'Livraison Redondante Dual-Homed' },
            description: {
              pt: 'Duplo acesso físico e encaminhamento redundante para sedes empresariais, bancos e operações que exigem continuidade ininterrupta.',
              en: 'Dual physical access paths and redundant routing engineered for headquarters, banks, and zero-downtime operations.',
              fr: 'Double accès physique et routage redondant conçus pour les sites critiques.',
            },
            bullets: [
              { pt: 'Failover automático em caso de corte de fibra no último quilómetro', en: 'Automatic failover protecting against last-mile fiber cuts', fr: 'Basculement automatique en cas de coupure fibre locale' },
              { pt: 'SLA elevado com monitorização contínua 24/7 pelo NOC', en: 'Enhanced SLA with 24/7 proactive NOC monitoring', fr: 'SLA renforcé avec supervision NOC 24/7' },
            ],
          },
        ],
      },
      {
        id: 'gdi',
        label: { pt: 'Metro Connect / GDI', en: 'Metro Connect / GDI', fr: 'Metro Connect / GDI' },
        icon: 'server',
        bannerImage: '/img/servicos/gdi.jpg',
        bannerPill: { pt: 'Interconexão Global de Data Centers', en: 'Global Data Center Interconnection', fr: 'Interconnexion Globale de Data Centers' },
        kicker: { pt: 'Global Data Center Interconnection', en: 'Global Data Center Interconnection', fr: 'Interconnexion de Data Centers' },
        title: {
          pt: 'Interligue data centers em África, Américas e Europa com baixa latência',
          en: 'Interconnect data centers across Africa, the Americas, and Europe with low latency',
          fr: 'Interconnectez vos data centers en Afrique, Amériques et Europe à faible latence',
        },
        highlights: [
          {
            pt: 'Conectividade Layer 2/Layer 3 privada e de alta capacidade entre os data centers da Angola Cables e mais de 900 data centers parceiros no mundo.',
            en: 'High-capacity private Layer 2/Layer 3 interconnect linking Angola Cables data center facilities with 900+ partner data centers worldwide.',
            fr: 'Interconnexion privée haute capacité reliant les data centers Angola Cables à plus de 900 data centers partenaires.',
          },
        ],
        industries: [
          { pt: 'Cloud & SaaS', en: 'Cloud & SaaS', fr: 'Cloud & SaaS' },
          { pt: 'Serviços Financeiros', en: 'Financial Services', fr: 'Services Financiers' },
          { pt: 'Operadores & Data Centers', en: 'Carriers & Data Centers', fr: 'Opérateurs & Data Centers' },
        ],
        capabilities: [
          { pt: 'Replicação síncrona/assíncrona e continuidade de negócio entre sites globais', en: 'Synchronous/asynchronous replication and disaster recovery across global sites', fr: 'Réplication et reprise d’activité entre sites mondiaux' },
          { pt: 'Activação ágil entre data centers pré-interligados no ecossistema Angola Cables', en: 'Rapid turn-up across pre-connected data centers in the Angola Cables ecosystem', fr: 'Déploiement rapide entre data centers pré-interconnectés' },
          { pt: 'Segurança ponta-a-ponta sem atravessar a Internet pública', en: 'End-to-end private security bypassing the public Internet', fr: 'Sécurité privée de bout en bout hors Internet public' },
        ],
        productRoute: '/product/global_data_center_interconnection_gdi',
        accordionHeader: { pt: 'Arquitectura DCI', en: 'DCI Architecture', fr: 'Architecture DCI' },
        accordions: [
          {
            title: { pt: 'Metro Connect em Anéis Metropolitanos', en: 'Metro Connect Optical Rings', fr: 'Metro Connect sur Boucles Optiques' },
            description: {
              pt: 'Interligação privada de ultra-baixa latência entre escritórios, campus corporativos e data centers na mesma área metropolitana.',
              en: 'Ultra-low-latency private optical connectivity linking offices, corporate campuses, and data centers across the same metro area.',
              fr: 'Connectivité optique privée à très faible latence reliant bureaux et data centers métropolitains.',
            },
            bullets: [
              { pt: 'Baixo jitter e latência determinística para tráfego crítico', en: 'Low jitter and deterministic latency for critical traffic', fr: 'Faible gigue et latence déterministe' },
              { pt: 'Topologias ponto-a-ponto ou multiponto (E-Line / E-LAN)', en: 'Point-to-point and multipoint topologies (E-Line / E-LAN)', fr: 'Topologies point-à-point ou multipoint (E-Line / E-LAN)' },
            ],
          },
          {
            title: { pt: 'Global DCI Transatlântico', en: 'Transatlantic Global DCI', fr: 'DCI Global Transatlantique' },
            description: {
              pt: 'Liga directamente os seus racks em Luanda, Fortaleza, São Paulo, Miami, Lisboa e Londres sobre o backbone submarino proprietário.',
              en: 'Directly interconnects your racks across Luanda, Fortaleza, São Paulo, Miami, Lisbon, and London over our subsea backbone.',
              fr: 'Relie directement vos baies entre Luanda, Fortaleza, São Paulo, Miami, Lisbonne et Londres.',
            },
            bullets: [
              { pt: 'Mais de 900 data centers interligados no ecossistema global', en: '900+ connected data centers across the global ecosystem', fr: 'Plus de 900 data centers interconnectés dans le monde' },
              { pt: 'Escalável de 1 Gbps a 100 Gbps sem atravessar a Internet pública', en: 'Scales from 1 Gbps to 100 Gbps bypassing the public Internet', fr: 'Évolutif de 1 Gbps à 100 Gbps hors Internet public' },
            ],
          },
        ],
      },
      {
        id: 'acloud-connect',
        label: { pt: 'ACloud Connect', en: 'ACloud Connect', fr: 'ACloud Connect' },
        icon: 'cloud-upload',
        bannerImage: '/img/servicos/cloud-connect.jpeg',
        bannerPill: { pt: 'Acesso Privado Multi-Cloud', en: 'Private Multi-Cloud On-Ramp', fr: 'Accès Privé Multi-Cloud' },
        kicker: { pt: 'Direct Cloud On-Ramp', en: 'Direct Cloud On-Ramp', fr: 'Accès Direct au Cloud' },
        title: {
          pt: 'Ligação privada e dedicada directamente à AWS, Azure, Google Cloud e Oracle',
          en: 'Direct private connectivity to AWS, Microsoft Azure, Google Cloud & Oracle',
          fr: 'Connectivité privée dédiée vers AWS, Azure, Google Cloud et Oracle',
        },
        highlights: [
          {
            pt: 'Elimine a imprevisibilidade da Internet pública com ligações dedicadas de baixa latência directamente aos principais provedores de cloud pública.',
            en: 'Bypass public Internet congestion with dedicated low-latency private links straight into leading global public cloud providers.',
            fr: 'Évitez la congestion de l’Internet public grâce à des liaisons privées dédiées vers les grands clouds publics.',
          },
        ],
        industries: [
          { pt: 'Empresas Multi-Cloud', en: 'Multi-Cloud Enterprises', fr: 'Entreprises Multi-Cloud' },
          { pt: 'Fintech & Banca', en: 'Fintech & Banking', fr: 'Fintech & Banque' },
          { pt: 'SaaS & Tecnologia', en: 'SaaS & Technology', fr: 'SaaS & Technologie' },
        ],
        capabilities: [
          { pt: 'Suporte a AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect e OCI', en: 'Supports AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect & OCI', fr: 'Compatible AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect et OCI' },
          { pt: 'Redução dos custos de egresso de dados (egress fees) e latência previsível', en: 'Lower cloud egress costs and predictable application latency', fr: 'Coûts de sortie cloud réduits et latence prévisible' },
          { pt: 'Segurança reforçada para dados regulados e ambientes híbridos', en: 'Hardened security for regulated workloads and hybrid architectures', fr: 'Sécurité renforcée pour charges réglementées et environnements hybrides' },
        ],
        productRoute: '/product/acloud_connect',
        accordionHeader: { pt: 'Arquitectura Cloud On-Ramp', en: 'Cloud On-Ramp Architecture', fr: 'Architecture Cloud On-Ramp' },
        accordions: [
          {
            title: { pt: 'On-Ramp Directo (AWS, Azure, GCP, OCI)', en: 'Direct Cloud On-Ramp (AWS, Azure, GCP, OCI)', fr: 'On-Ramp Direct (AWS, Azure, GCP, OCI)' },
            description: {
              pt: 'Ligue a sua infra-estrutura directamente aos maiores provedores de cloud pública sem passar pela Internet pública, reduzindo latência e custos de egress.',
              en: 'Connect your infrastructure directly to major public cloud providers bypassing the public Internet for lower latency and egress fees.',
              fr: 'Connectez votre infrastructure directement aux grands clouds publics hors Internet public.',
            },
            bullets: [
              { pt: 'Provisionamento rápido de circuitos virtuais dedicados', en: 'Rapid provisioning of dedicated virtual cloud circuits', fr: 'Provisionnement rapide de circuits virtuels dédiés' },
              { pt: 'Banda escalável de 50 Mbps até 10 Gbps+', en: 'Scalable bandwidth from 50 Mbps to 10 Gbps+', fr: 'Bande passante évolutive de 50 Mbps à 10 Gbps+' },
            ],
          },
          {
            title: { pt: 'Arquitectura Híbrida Redundante', en: 'Redundant Hybrid Architecture', fr: 'Architecture Hybride Redondante' },
            description: {
              pt: 'Integre ambientes on-premise, Clouds2Africa e múltiplas nuvens públicas com circuitos redundantes e failover automático.',
              en: 'Unify on-premises systems, Clouds2Africa, and multiple public clouds with redundant circuits and automated failover.',
              fr: 'Unifiez vos environnements sur site, Clouds2Africa et multi-cloud avec basculement automatique.',
            },
            bullets: [
              { pt: 'Ligações redundantes com failover automático entre regiões', en: 'Redundant virtual circuits with cross-region failover', fr: 'Circuits redondants avec basculement inter-régions' },
              { pt: 'Segurança ponta-a-ponta para workloads financeiros e críticos', en: 'End-to-end private security for financial and regulated workloads', fr: 'Sécurité privée de bout en bout pour charges critiques' },
            ],
          },
        ],
      },
    ],
  };
}
