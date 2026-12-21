import { Component } from '@angular/core';
import {
  CategoryPageConfig,
  CategoryShowcaseComponent,
} from '../../layout/category-showcase/category-showcase.component';

@Component({
  selector: 'app-seguranca',
  standalone: true,
  imports: [CategoryShowcaseComponent],
  templateUrl: './seguranca.component.html',
  styleUrl: './seguranca.component.css',
})
export class SegurancaComponent {
  readonly config: CategoryPageConfig = {
    badge: { pt: 'Cibersegurança', en: 'Cybersecurity', fr: 'Cybersécurité' },
    badgeIcon: 'lock',
    heroImage: '/img/produtos/seguranca-hero.webp',
    heroSrcset:
      '/img/produtos/seguranca-hero-800.webp 800w, /img/produtos/seguranca-hero-1280.webp 1280w, /img/produtos/seguranca-hero.webp 1920w',
    titleLine1: {
      pt: 'Defenda a sua infra-estrutura com soluções',
      en: 'Defend your infrastructure with intelligent',
      fr: 'Protégez votre infrastructure grâce à des',
    },
    titleHighlight: {
      pt: 'inteligentes de cibersegurança.',
      en: 'carrier-grade cybersecurity solutions.',
      fr: 'solutions intelligentes de cybersécurité.',
    },
    subtext: {
      pt: 'Protecção Anti-DDoS no backbone, defesa de servidores de origem, WAF para aplicações web/APIs e segurança de DNS gerida 24/7 para manter a continuidade do seu negócio.',
      en: 'Backbone Anti-DDoS scrubbing, origin server protection, managed WAF for web apps & APIs, and Anycast DNS defense monitored 24/7 to guarantee business continuity.',
      fr: 'Protection Anti-DDoS sur le backbone, défense des serveurs d’origine, WAF managé et sécurité DNS supervisés 24/7.',
    },
    tabs: [
      {
        id: 'cleanpipe',
        label: { pt: 'Clean Pipe - Anti-DDoS', en: 'Clean Pipe - Anti-DDoS', fr: 'Clean Pipe - Anti-DDoS' },
        icon: 'bolt',
        bannerImage: '/img/shieldsbg.webp',
        bannerPill: { pt: 'Mitigação DDoS em Tempo Real no Backbone', en: 'Real-Time Backbone DDoS Scrubbing', fr: 'Atténuation DDoS Temps Réel' },
        kicker: { pt: 'Protecção de Rede & ISPs', en: 'Network & ISP Protection', fr: 'Protection Réseau & FAI' },
        title: {
          pt: 'Bloqueie ataques DDoS volumétricos antes que atinjam a sua rede',
          en: 'Stop volumetric DDoS attacks at the backbone before they reach your network',
          fr: 'Bloquez les attaques DDoS volumétriques avant qu’elles n’atteignent votre réseau',
        },
        highlights: [
          {
            pt: 'O Clean Pipe inspecciona e limpa continuamente o tráfego malicioso directamente nos centros de mitigação da Angola Cables, entregando apenas tráfego legítimo à sua infra-estrutura.',
            en: 'Clean Pipe continuously inspects and scrubs malicious traffic inside Angola Cables scrubbing centers, forwarding only legitimate traffic to your network.',
            fr: 'Clean Pipe filtre le trafic malveillant en temps réel dans les centres de nettoyage d’Angola Cables.',
          },
        ],
        industries: [
          { pt: 'ISPs & Operadores', en: 'ISPs & Carriers', fr: 'FAI & Opérateurs' },
          { pt: 'Banca & Pagamentos', en: 'Banking & Payments', fr: 'Banque & Paiements' },
          { pt: 'Governo & Energia', en: 'Government & Energy', fr: 'Gouvernement & Énergie' },
        ],
        capabilities: [
          { pt: 'Detecção e mitigação automática em segundos contra ataques L3/L4 e L7', en: 'Automatic sub-minute detection and mitigation of L3/L4 and L7 attacks', fr: 'Détection et atténuation automatiques en quelques secondes (L3/L4/L7)' },
          { pt: 'Protecção integrada ao IP Transit e DIA sem adicionar hardware local', en: 'Natively integrated with IP Transit and DIA with zero on-prem hardware required', fr: 'Intégré nativement à IP Transit et DIA sans matériel supplémentaire' },
          { pt: 'Relatórios detalhados de incidentes e monitorização SOC 24/7', en: 'Detailed attack telemetry reports and 24/7 SOC oversight', fr: 'Rapports détaillés d’incidents et supervision SOC 24/7' },
        ],
        productRoute: '/product/cleanpipe_-_anti-ddos',
        accordionHeader: { pt: 'Arquitectura Anti-DDoS', en: 'Anti-DDoS Architecture', fr: 'Architecture Anti-DDoS' },
        accordions: [
          {
            title: { pt: 'Scrubbing Always-On', en: 'Always-On Scrubbing', fr: 'Nettoyage Always-On' },
            description: {
              pt: 'Todo o tráfego de entrada passa continuamente pelos centros de mitigação da Angola Cables, oferecendo protecção imediata sem tempo de desvio contra ataques repentinos.',
              en: 'All inbound traffic flows continuously through Angola Cables scrubbing centers, delivering instant zero-diversion protection against sudden floods.',
              fr: 'Tout le trafic entrant transite en continu par nos centres de nettoyage pour une protection instantanée.',
            },
            bullets: [
              { pt: 'Mitigação instantânea sem janela de detecção', en: 'Instantaneous mitigation with zero diversion delay', fr: 'Atténuation instantanée sans délai de déviation' },
              { pt: 'Sem impacto na latência do tráfego legítimo', en: 'Minimal latency impact on clean customer traffic', fr: 'Impact minimal sur la latence du trafic légitime' },
            ],
          },
          {
            title: { pt: 'Mitigação On-Demand (BGP / FlowSpec)', en: 'On-Demand Mitigation (BGP / FlowSpec)', fr: 'Atténuation À la Demande (BGP / FlowSpec)' },
            description: {
              pt: 'Desvio dinâmico BGP/FlowSpec activado automaticamente quando anomalias de tráfego são detectadas, com capacidade multi-terabit para absorver ataques volumétricos e multi-vectoriais.',
              en: 'Dynamic BGP/FlowSpec diversion triggered automatically upon anomaly detection, with multi-terabit capacity to absorb volumetric and multi-vector attacks.',
              fr: 'Déviation dynamique BGP/FlowSpec déclenchée automatiquement pour absorber les attaques volumétriques et multi-vecteurs.',
            },
            bullets: [
              { pt: 'Absorção de SYN floods, amplificação UDP/DNS/NTP e ataques mistos', en: 'Neutralizes SYN floods, UDP/DNS/NTP reflection, and multi-vector storms', fr: 'Neutralise les floods SYN, l’amplification UDP/DNS/NTP et les attaques mixtes' },
              { pt: 'Políticas de filtragem personalizadas por prefixo IP', en: 'Custom mitigation policies tuned per IP prefix', fr: 'Politiques de filtrage adaptées par préfixe IP' },
            ],
          },
        ],
      },
      {
        id: 'origin-protection',
        label: { pt: 'Origin Protection', en: 'Origin Protection', fr: 'Origin Protection' },
        icon: 'shield',
        bannerImage: '/img/cyber.png',
        bannerPill: { pt: 'Blindagem de Servidores de Origem', en: 'Origin Server Shielding', fr: 'Protection des Serveurs d’Origine' },
        kicker: { pt: 'Protecção de Infra-estrutura Crítica', en: 'Critical Origin Defense', fr: 'Défense des Origines Critiques' },
        title: {
          pt: 'Proteja servidores de origem, portais e APIs contra ataques directos ao IP',
          en: 'Shield origin servers, web portals, and APIs against direct-to-origin DDoS',
          fr: 'Protégez vos serveurs d’origine, portails et API contre les attaques directes',
        },
        highlights: [
          {
            pt: 'Impede que atacantes contornem camadas de cache/CDN e saturem directamente o servidor de origem, mantendo aplicações críticas sempre disponíveis.',
            en: 'Prevents attackers from bypassing CDN/edge layers to overwhelm origin servers directly, keeping business-critical portals online.',
            fr: 'Empêche les attaquants de contourner les couches edge pour saturer directement vos serveurs d’origine.',
          },
        ],
        industries: [
          { pt: 'Portais Bancários', en: 'Banking Portals', fr: 'Portails Bancaires' },
          { pt: 'E-commerce & APIs', en: 'E-commerce & APIs', fr: 'E-commerce & API' },
          { pt: 'Plataformas SaaS', en: 'SaaS Platforms', fr: 'Plateformes SaaS' },
        ],
        capabilities: [
          { pt: 'Filtragem contínua de pacotes anómalos e protecção da largura de banda de origem', en: 'Continuous anomalous packet filtering protecting origin bandwidth', fr: 'Filtrage continu des paquets anormaux protégeant la bande passante' },
          { pt: 'Ocultação e restrição de acesso directo aos IPs reais dos servidores', en: 'IP masking and strict origin access control policies', fr: 'Masquage IP et contrôle d’accès strict vers l’origine' },
          { pt: 'Alta disponibilidade garantida mesmo durante picos de ataque', en: 'Guaranteed availability even under sustained attack waves', fr: 'Haute disponibilité maintenue même sous attaque soutenue' },
        ],
        productRoute: '/product/origin_protection_-_anti-ddos',
        accordionHeader: { pt: 'Camadas de Defesa', en: 'Defense Layers', fr: 'Couches de Défense' },
        accordions: [
          {
            title: { pt: 'Blindagem e Ocultação de Origem', en: 'Origin Hardening & IP Masking', fr: 'Durcissement & Masquage d’Origine' },
            description: {
              pt: 'Oculta os endereços IP reais dos servidores de origem e bloqueia tentativas de acesso directo que tentem contornar camadas de CDN ou proxy.',
              en: 'Hides real origin IP addresses and blocks direct-to-origin traffic attempting to bypass CDN or reverse-proxy layers.',
              fr: 'Masque les adresses IP réelles d’origine et bloque le trafic contournant vos couches edge.',
            },
            bullets: [
              { pt: 'Restrição estrita de acesso por listas de permissão (allowlists)', en: 'Strict origin access restriction via verified allowlists', fr: 'Restriction d’accès stricte par listes autorisées' },
              { pt: 'Compatível com servidores on-premise ou cloud híbrida', en: 'Compatible with on-premise servers and hybrid cloud deployments', fr: 'Compatible serveurs sur site et cloud hybride' },
            ],
          },
          {
            title: { pt: 'Túnel Limpo e Encaminhamento Seguro', en: 'Clean Tunneling & Validated Forwarding', fr: 'Tunneling Propre & Acheminement Sécurisé' },
            description: {
              pt: 'Encaminha exclusivamente requisições validadas até ao servidor de origem através de rotas limpas e monitorizadas 24/7 pela engenharia de segurança.',
              en: 'Forwards only validated requests to your origin infrastructure over clean, continuously monitored network tunnels.',
              fr: 'Achemine uniquement les requêtes validées vers votre serveur d’origine via des tunnels propres.',
            },
            bullets: [
              { pt: 'Entrega via túnel GRE ou ligação privada dedicada', en: 'Delivered over GRE tunnels or private dedicated interconnects', fr: 'Livré via tunnels GRE ou interconnexions privées dédiées' },
              { pt: 'Alertas em tempo real e suporte de engenharia de segurança', en: 'Real-time alerting backed by security engineers', fr: 'Alertes en temps réel avec support d’ingénieurs sécurité' },
            ],
          },
        ],
      },
      {
        id: 'application-protection',
        label: { pt: 'Application Protection', en: 'Application Protection', fr: 'Application Protection' },
        icon: 'code',
        bannerImage: '/img/cybersec.png',
        bannerPill: { pt: 'WAF Gerido & Segurança de APIs', en: 'Managed WAF & API Security', fr: 'WAF Managé & Sécurité API' },
        kicker: { pt: 'Segurança de Camada 7', en: 'Layer 7 Security', fr: 'Sécurité Couche 7' },
        title: {
          pt: 'Defenda aplicações web e APIs contra OWASP Top 10, bots e exploração de vulnerabilidades',
          en: 'Protect web apps and APIs against OWASP Top 10, malicious bots, and exploits',
          fr: 'Protégez applications web et API contre OWASP Top 10, bots et vulnérabilités',
        },
        highlights: [
          {
            pt: 'Web Application Firewall (WAF) gerido com inspecção profunda de tráfego HTTP/HTTPS, mitigação de bots automatizados e virtual patching para vulnerabilidades zero-day.',
            en: 'Managed Web Application Firewall (WAF) with deep HTTP/HTTPS inspection, automated bot mitigation, and virtual patching for emerging vulnerabilities.',
            fr: 'Pare-feu applicatif (WAF) managé avec inspection HTTP/HTTPS approfondie, lutte anti-bots et virtual patching.',
          },
        ],
        industries: [
          { pt: 'Fintech & Banca Digital', en: 'Fintech & Digital Banking', fr: 'Fintech & Banque Digitale' },
          { pt: 'Comércio Electrónico', en: 'E-commerce', fr: 'E-commerce' },
          { pt: 'Portais Governamentais', en: 'Government Portals', fr: 'Portails Publics' },
        ],
        capabilities: [
          { pt: 'Protecção contra SQL Injection, XSS, CSRF e ataques automatizados a credenciais', en: 'Blocks SQL Injection, XSS, CSRF, and credential-stuffing bots', fr: 'Bloque SQL Injection, XSS, CSRF et attaques par bots' },
          { pt: 'Rate limiting inteligente e protecção de endpoints REST/GraphQL', en: 'Smart rate limiting and REST/GraphQL API endpoint protection', fr: 'Limitation de débit intelligente et protection API REST/GraphQL' },
          { pt: 'Conformidade acelerada para auditorias PCI-DSS e ISO 27001', en: 'Accelerates PCI-DSS and ISO 27001 security compliance', fr: 'Accélère la conformité PCI-DSS et ISO 27001' },
        ],
        productRoute: '/product/application_protection_service',
        accordionHeader: { pt: 'Recursos WAF & API', en: 'WAF & API Features', fr: 'Fonctionnalités WAF & API' },
        accordions: [
          {
            title: { pt: 'Inspecção Profunda HTTP/HTTPS (WAF)', en: 'Deep HTTP/HTTPS Inspection (WAF)', fr: 'Inspection Profonde HTTP/HTTPS (WAF)' },
            description: {
              pt: 'Analisa cabeçalhos, payloads e comportamento de sessão em tempo real para bloquear injecções SQL, XSS, CSRF e bots automatizados antes de chegarem à aplicação.',
              en: 'Inspects headers, payloads, and session behavior in real time to block SQLi, XSS, CSRF, and automated bots before reaching your app.',
              fr: 'Analyse en temps réel en-têtes, requêtes et sessions pour bloquer SQLi, XSS, CSRF et bots malveillants.',
            },
            bullets: [
              { pt: 'Regras actualizadas continuamente contra novas ameaças OWASP', en: 'Continuously updated OWASP threat intelligence rulesets', fr: 'Règles OWASP continuellement mises à jour' },
              { pt: 'Logs detalhados para análise forense e integração SIEM', en: 'Rich audit logs ready for forensics and SIEM ingestion', fr: 'Journaux détaillés prêts pour l’analyse et les SIEM' },
            ],
          },
          {
            title: { pt: 'Virtual Patching & Protecção de APIs', en: 'Virtual Patching & API Security', fr: 'Virtual Patching & Sécurité API' },
            description: {
              pt: 'Aplica protecções imediatas na borda contra vulnerabilidades zero-day e valida schemas, autenticação e limites de taxa para APIs REST e GraphQL.',
              en: 'Applies immediate edge mitigations against zero-day flaws while enforcing schema validation and rate limits across REST and GraphQL APIs.',
              fr: 'Applique des correctifs virtuels en périphérie contre les failles zero-day et protège vos API REST et GraphQL.',
            },
            bullets: [
              { pt: 'Reduz a janela de exposição enquanto o patch definitivo é implementado', en: 'Shrinks exposure windows while permanent code fixes are deployed', fr: 'Réduit la fenêtre d’exposition avant déploiement du correctif' },
              { pt: 'Rate limiting granular por endpoint, IP ou token', en: 'Granular rate limiting per endpoint, IP, or API token', fr: 'Limitation de débit granulaire par endpoint, IP ou jeton' },
            ],
          },
        ],
      },
      {
        id: 'dns-protection',
        label: { pt: 'DNS Protection', en: 'DNS Protection', fr: 'DNS Protection' },
        icon: 'world',
        bannerImage: '/img/servicos/seguranca.jpeg',
        bannerPill: { pt: 'DNS Autoritativo Anycast & DNSSEC', en: 'Anycast Authoritative DNS & DNSSEC', fr: 'DNS Autoritaire Anycast & DNSSEC' },
        kicker: { pt: 'Resiliência de Resolução de Domínios', en: 'Domain Resolution Resilience', fr: 'Résilience DNS' },
        title: {
          pt: 'Resolução DNS de alta disponibilidade resiliente contra floods e sequestro de domínio',
          en: 'High-availability authoritative DNS resilient against floods and hijacking',
          fr: 'DNS autoritaire haute disponibilité résilient contre les attaques et détournements',
        },
        highlights: [
          {
            pt: 'Garanta 100% de disponibilidade na resolução dos seus domínios com rede Anycast global que absorve ataques NXDOMAIN, amplificação DNS e cache poisoning.',
            en: 'Guarantee continuous domain resolution uptime over a global Anycast network absorbing NXDOMAIN storms, DNS reflection, and cache poisoning.',
            fr: 'Garantissez une résolution continue de vos domaines grâce au réseau Anycast mondial absorbant les attaques DNS.',
          },
        ],
        industries: [
          { pt: 'Portais Críticos', en: 'Mission-Critical Portals', fr: 'Portails Critiques' },
          { pt: 'Sector Financeiro', en: 'Financial Sector', fr: 'Secteur Financier' },
          { pt: 'Telecom & Empresas', en: 'Telecom & Enterprise', fr: 'Télécoms & Entreprises' },
        ],
        capabilities: [
          { pt: 'Distribuição Anycast global com resolução rápida e redundante', en: 'Global Anycast distribution with fast, redundant query resolution', fr: 'Distribution Anycast mondiale rapide et redondante' },
          { pt: 'Suporte nativo a DNSSEC contra cache poisoning e spoofing', en: 'Native DNSSEC cryptographic signing preventing cache poisoning', fr: 'Signature DNSSEC native contre l’empoisonnement de cache' },
          { pt: 'Propagação instantânea de registos e failover automático', en: 'Instant record propagation with automated health-checked failover', fr: 'Propagation instantanée des enregistrements et basculement automatique' },
        ],
        productRoute: '/product/dns_protection_service',
        accordionHeader: { pt: 'Infra-estrutura DNS', en: 'DNS Infrastructure', fr: 'Infrastructure DNS' },
        accordions: [
          {
            title: { pt: 'Constelação DNS Anycast Global', en: 'Global Anycast DNS Constellation', fr: 'Constellation DNS Anycast Mondiale' },
            description: {
              pt: 'Cada consulta DNS é encaminhada automaticamente ao nó saudável mais próximo, minimizando a latência de resolução e isolando ataques regionais.',
              en: 'Every DNS lookup routes automatically to the closest healthy node, reducing resolution latency while isolating regional attack traffic.',
              fr: 'Chaque requête DNS est dirigée vers le nœud sain le plus proche pour une latence minimale.',
            },
            bullets: [
              { pt: 'Suporte completo a IPv6 (AAAA), ALIAS e CNAME flattening', en: 'Full support for IPv6 (AAAA), ALIAS, and Apex CNAME flattening', fr: 'Support complet IPv6 (AAAA), ALIAS et CNAME flattening' },
              { pt: 'Failover automático com health checks contínuos', en: 'Automated failover driven by continuous health checks', fr: 'Basculement automatique avec contrôles de santé continus' },
            ],
          },
          {
            title: { pt: 'Assinatura DNSSEC & Rate Limiting', en: 'DNSSEC Signing & Query Rate Limiting', fr: 'Signature DNSSEC & Limitation de Requêtes' },
            description: {
              pt: 'Assegura a autenticidade criptográfica das respostas DNS contra cache poisoning e bloqueia tempestades de consultas NXDOMAIN e floods maliciosos.',
              en: 'Enforces cryptographic DNS response authenticity against cache poisoning while filtering NXDOMAIN storms and rogue query floods.',
              fr: 'Garantit l’authenticité cryptographique des réponses DNS et filtre les tempêtes de requêtes malveillantes.',
            },
            bullets: [
              { pt: 'Protecção activa contra DNS spoofing e sequestro de domínio', en: 'Active defense against DNS spoofing and domain hijacking', fr: 'Défense active contre le spoofing et le détournement de domaine' },
              { pt: 'Filtragem granular de consultas maliciosas (Rate Limiting)', en: 'Granular query-rate limiting against rogue DNS floods', fr: 'Limitation granulaire contre les floods DNS' },
            ],
          },
        ],
      },
    ],
  };
}
