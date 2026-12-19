import { Component } from '@angular/core';
import {
  CategoryPageConfig,
  CategoryShowcaseComponent,
} from '../../layout/category-showcase/category-showcase.component';

@Component({
  selector: 'app-cloudservices',
  standalone: true,
  imports: [CategoryShowcaseComponent],
  templateUrl: './cloudservices.component.html',
  styleUrl: './cloudservices.component.css',
})
export class CloudservicesComponent {
  readonly config: CategoryPageConfig = {
    badge: { pt: 'Cloud', en: 'Cloud Services', fr: 'Services Cloud' },
    badgeIcon: 'cloud-upload',
    heroImage: '/img/banner-cloud-2.webp',
    titleLine1: {
      pt: 'Infraestrutura cloud soberana e escalável',
      en: 'Sovereign, scalable cloud infrastructure',
      fr: 'Infrastructure cloud souveraine et évolutive',
    },
    titleHighlight: {
      pt: 'para a sua empresa crescer sem limites.',
      en: 'built to scale your business without limits.',
      fr: 'pour développer votre entreprise sans limites.',
    },
    subtext: {
      pt: 'Computação, Kubernetes gerido, backup com disaster recovery e armazenamento escalável alojados nos data centers Tier III da Angola Cables com baixa latência e suporte local.',
      en: 'Enterprise compute, managed Kubernetes, cloud backup & disaster recovery, and scalable storage hosted in Angola Cables Tier III data centers with low latency and local support.',
      fr: 'Calcul, Kubernetes managé, sauvegarde et reprise d’activité ainsi que stockage évolutif hébergés dans les data centers Tier III d’Angola Cables.',
    },
    tabs: [
      {
        id: 'clouds2africa',
        label: { pt: 'Clouds2Africa', en: 'Clouds2Africa', fr: 'Clouds2Africa' },
        icon: 'cloud-upload',
        bannerImage: '/img/servicos/cloud-africa.png',
        bannerPill: { pt: 'Infraestrutura Cloud Empresarial (IaaS)', en: 'Enterprise Cloud Platform (IaaS)', fr: 'Plateforme Cloud Entreprise (IaaS)' },
        kicker: { pt: 'Computação, Rede & Armazenamento', en: 'Compute, Network & Storage', fr: 'Calcul, Réseau & Stockage' },
        title: {
          pt: 'Plataforma cloud de alto desempenho alojada em data centers Tier III',
          en: 'High-performance enterprise cloud hosted in Tier III data centers',
          fr: 'Cloud d’entreprise haute performance hébergé en data centers Tier III',
        },
        highlights: [
          {
            pt: 'A Clouds2Africa oferece recursos virtuais sob demanda com soberania de dados, faturação previsível em moeda local e ligação direta ao backbone submarino da Angola Cables.',
            en: 'Clouds2Africa delivers on-demand virtual compute, networking, and storage with data sovereignty, predictable pricing, and direct connectivity to the Angola Cables subsea backbone.',
            fr: 'Clouds2Africa fournit calcul, réseau et stockage à la demande avec souveraineté des données et connectivité directe au backbone sous-marin.',
          },
        ],
        industries: [
          { pt: 'Banca & Finanças', en: 'Banking & Finance', fr: 'Banque & Finance' },
          { pt: 'Setor Público', en: 'Public Sector', fr: 'Secteur Public' },
          { pt: 'Empresas & PMEs', en: 'Enterprises & SMEs', fr: 'Entreprises & PME' },
          { pt: 'ISPs & Software', en: 'ISPs & Software', fr: 'FAI & Éditeurs' },
        ],
        capabilities: [
          { pt: 'Provisionamento rápido de máquinas virtuais, redes privadas e firewalls virtuais', en: 'Rapid provisioning of virtual machines, private networks, and virtual firewalls', fr: 'Provisionnement rapide de VM, réseaux privés et pare-feu virtuels' },
          { pt: 'Soberania de dados e conformidade com ISO 27001 e ISO 22301', en: 'Data sovereignty backed by ISO 27001 and ISO 22301 certifications', fr: 'Souveraineté des données certifiée ISO 27001 et ISO 22301' },
          { pt: 'Suporte técnico especializado 24/7 com baixa latência para utilizadores regionais', en: '24/7 local engineering support with ultra-low regional latency', fr: 'Support technique 24/7 et très faible latence régionale' },
        ],
        productRoute: '/product/clouds2africa',
        platformUrl: 'https://www.clouds2africa.com/',
        platformLabel: { pt: 'Aceder à Clouds2Africa', en: 'Go to Clouds2Africa', fr: 'Accéder à Clouds2Africa' },
        accordionHeader: { pt: 'Arquitetura IaaS', en: 'IaaS Architecture', fr: 'Architecture IaaS' },
        accordions: [
          {
            title: { pt: 'Cloud Pública Elástica', en: 'Elastic Public Cloud', fr: 'Cloud Public Élastique' },
            description: {
              pt: 'Recursos partilhados altamente escaláveis com provisionamento em minutos e pagamento conforme o uso para aplicações web, desenvolvimento e produção.',
              en: 'Highly scalable shared compute pools provisioned in minutes with pay-as-you-go flexibility for web apps, dev/test, and production.',
              fr: 'Ressources partagées évolutives provisionnées en quelques minutes avec facturation à l’usage.',
            },
            bullets: [
              { pt: 'Escala vertical e horizontal sem paragem de serviço', en: 'Seamless vertical and horizontal scaling without downtime', fr: 'Montée en charge sans interruption de service' },
              { pt: 'Faturação previsível em moeda local sem custos ocultos', en: 'Predictable local-currency billing with transparent egress', fr: 'Facturation prévisible en devise locale' },
            ],
          },
          {
            title: { pt: 'Cloud Privada Dedicada', en: 'Dedicated Private Cloud', fr: 'Cloud Privé Dédié' },
            description: {
              pt: 'Clusters físicos isolados e dedicados exclusivamente à sua organização, ideais para banca, setor público e cargas de trabalho reguladas.',
              en: 'Physically isolated clusters dedicated exclusively to your organization, built for banking, public sector, and regulated workloads.',
              fr: 'Clusters physiquement isolés dédiés à votre organisation pour les charges réglementées.',
            },
            bullets: [
              { pt: 'Isolamento total de computação, rede e armazenamento', en: 'Complete compute, network, and storage isolation', fr: 'Isolation complète calcul, réseau et stockage' },
              { pt: 'Conformidade certificada ISO 27001 e ISO 22301', en: 'ISO 27001 and ISO 22301 certified governance', fr: 'Gouvernance certifiée ISO 27001 et ISO 22301' },
            ],
          },
          {
            title: { pt: 'Arquitetura Híbrida & Multi-Cloud', en: 'Hybrid & Multi-Cloud Integration', fr: 'Intégration Hybride & Multi-Cloud' },
            description: {
              pt: 'Combine a sua infraestrutura local ou Clouds2Africa com grandes clouds públicas através de ligações privadas de baixa latência.',
              en: 'Connect on-premises systems or Clouds2Africa workloads seamlessly to global hyperscalers over private low-latency links.',
              fr: 'Reliez votre infrastructure locale ou Clouds2Africa aux grands clouds publics via liaisons privées.',
            },
            bullets: [
              { pt: 'Integração nativa com Backup2Africa e ACloud Connect', en: 'Native integration with Backup2Africa and ACloud Connect', fr: 'Intégration native avec Backup2Africa et ACloud Connect' },
              { pt: 'Gestão unificada de redes privadas e firewalls virtuais', en: 'Unified private networking and virtual firewall policies', fr: 'Gestion unifiée des réseaux privés et pare-feu virtuels' },
            ],
          },
        ],
      },
      {
        id: 'backup2africa',
        label: { pt: 'Backup2Africa', en: 'Backup2Africa', fr: 'Backup2Africa' },
        icon: 'history',
        bannerImage: '/img/servicos/backups.png',
        bannerPill: { pt: 'Backup Gerido & Disaster Recovery', en: 'Managed Backup & Disaster Recovery', fr: 'Sauvegarde & Reprise d’Activité' },
        kicker: { pt: 'Continuidade de Negócio', en: 'Business Continuity', fr: 'Continuité d’Activité' },
        title: {
          pt: 'Proteção automatizada de dados e recuperação rápida contra ransomware e falhas',
          en: 'Automated data protection and rapid recovery from ransomware and outages',
          fr: 'Protection automatisée des données et reprise rapide après sinistre',
        },
        highlights: [
          {
            pt: 'Centralize cópias de segurança de servidores físicos, máquinas virtuais e bases de dados com replicação segura em data centers geograficamente separados.',
            en: 'Centralize backups for physical servers, VMs, and databases with encrypted geo-redundant replication across Tier III facilities.',
            fr: 'Centralisez les sauvegardes de serveurs physiques, VM et bases de données avec réplication géo-redondante chiffrée.',
          },
        ],
        industries: [
          { pt: 'Instituições Financeiras', en: 'Financial Institutions', fr: 'Institutions Financières' },
          { pt: 'Saúde & Governo', en: 'Healthcare & Government', fr: 'Santé & Secteur Public' },
          { pt: 'Retalho & Indústria', en: 'Retail & Industry', fr: 'Commerce & Industrie' },
        ],
        capabilities: [
          { pt: 'Backups imutáveis encriptados em trânsito e em repouso contra ransomware', en: 'Immutable backups encrypted in transit and at rest against ransomware', fr: 'Sauvegardes immuables chiffrées contre les ransomwares' },
          { pt: 'Objetivos rígidos de RPO e RTO com testes periódicos de recuperação', en: 'Strict RPO and RTO targets with verifiable recovery testing', fr: 'Objectifs RPO et RTO stricts avec tests de restauration' },
          { pt: 'Replicação intercontinental segura entre África e Brasil via SACS', en: 'Secure intercontinental replication between Africa and Brazil over SACS', fr: 'Réplication intercontinentale sécurisée Afrique–Brésil via SACS' },
        ],
        productRoute: '/product/backup2africa',
        platformUrl: 'https://pages.angolacables.com/backup2africa-2/',
        platformLabel: { pt: 'Aceder à Backup2Africa', en: 'Go to Backup2Africa', fr: 'Accéder à Backup2Africa' },
        accordionHeader: { pt: 'Proteção & Recuperação', en: 'Protection & Recovery', fr: 'Protection & Reprise' },
        accordions: [
          {
            title: { pt: 'Backup-as-a-Service (BaaS)', en: 'Backup-as-a-Service (BaaS)', fr: 'Backup-as-a-Service (BaaS)' },
            description: {
              pt: 'Políticas automatizadas de retenção diária, semanal e mensal com consola centralizada de monitorização e recuperação granular de ficheiros ou servidores.',
              en: 'Automated daily, weekly, and monthly retention policies with centralized monitoring and granular file or server restore.',
              fr: 'Politiques de rétention automatisées avec supervision centralisée et restauration granulaire.',
            },
            bullets: [
              { pt: 'Suporte a VMware, Hyper-V, Linux, Windows e bases de dados empresariais', en: 'Supports VMware, Hyper-V, Linux, Windows, and enterprise databases', fr: 'Compatible VMware, Hyper-V, Linux, Windows et bases de données' },
              { pt: 'Cópias imutáveis com encriptação ponta-a-ponta contra ransomware', en: 'Immutable end-to-end encrypted backups protecting against ransomware', fr: 'Sauvegardes immuables chiffrées contre les ransomwares' },
            ],
          },
          {
            title: { pt: 'Disaster Recovery-as-a-Service (DRaaS)', en: 'Disaster Recovery-as-a-Service (DRaaS)', fr: 'Disaster Recovery-as-a-Service (DRaaS)' },
            description: {
              pt: 'Replicação contínua para sites secundários Tier III com failover rápido de sistemas completos para manter o negócio operacional em caso de incidente grave.',
              en: 'Continuous replication to secondary Tier III sites enabling rapid full-system failover to keep operations running during severe outages.',
              fr: 'Réplication continue vers des sites Tier III secondaires pour un basculement rapide en cas de sinistre.',
            },
            bullets: [
              { pt: 'Recuperação rápida de sistemas completos em ambiente cloud', en: 'Rapid full-system failover into cloud recovery environments', fr: 'Basculement complet rapide vers l’environnement cloud' },
              { pt: 'Testes programados de recuperação sem impacto na produção', en: 'Scheduled recovery drills with zero production disruption', fr: 'Tests de reprise planifiés sans impact sur la production' },
            ],
          },
        ],
      },
      {
        id: 'managed-kubernetes',
        label: { pt: 'Managed Kubernetes', en: 'Managed Kubernetes', fr: 'Managed Kubernetes' },
        icon: 'code',
        bannerImage: '/img/servicos/kubernetes.webp',
        bannerPill: { pt: 'Orquestração de Contentores Gerida', en: 'Managed Container Orchestration', fr: 'Orchestration de Conteneurs Managée' },
        kicker: { pt: 'Cloud Native & DevOps', en: 'Cloud Native & DevOps', fr: 'Cloud Native & DevOps' },
        title: {
          pt: 'Clusters Kubernetes prontos para produção com gestão contínua e alta disponibilidade',
          en: 'Production-ready Kubernetes clusters with continuous management and HA',
          fr: 'Clusters Kubernetes prêts pour la production, managés en haute disponibilité',
        },
        highlights: [
          {
            pt: 'Acelere a entrega de microsserviços e aplicações modernas sem a complexidade operacional de manter o control plane, atualizações e segurança de clusters.',
            en: 'Accelerate microservices and modern app delivery without the operational burden of managing control planes, upgrades, and cluster security.',
            fr: 'Accélérez le déploiement de microservices sans gérer la complexité opérationnelle du control plane.',
          },
        ],
        industries: [
          { pt: 'Fintech & Pagamentos', en: 'Fintech & Payments', fr: 'Fintech & Paiements' },
          { pt: 'Software & SaaS', en: 'Software & SaaS', fr: 'Logiciels & SaaS' },
          { pt: 'E-commerce & Digital', en: 'E-commerce & Digital', fr: 'E-commerce & Digital' },
        ],
        capabilities: [
          { pt: 'Auto-scaling de nós e pods conforme picos de tráfego', en: 'Automated node and pod autoscaling for traffic spikes', fr: 'Auto-scaling automatique des nœuds et pods' },
          { pt: 'Atualizações de segurança, backups de etcd e monitorização 24/7 incluídos', en: 'Security patching, etcd backups, and 24/7 monitoring included', fr: 'Mises à jour de sécurité, sauvegardes etcd et supervision 24/7 incluses' },
          { pt: 'Integração nativa com pipelines CI/CD e armazenamento persistente', en: 'Seamless CI/CD pipeline integration and persistent volume storage', fr: 'Intégration CI/CD et volumes de stockage persistants' },
        ],
        productRoute: '/product/managed_kubernetes',
        platformUrl: 'https://kubernetes.clouds2africa.com/',
        platformLabel: { pt: 'Aceder à Plataforma Kubernetes', en: 'Go to Kubernetes Platform', fr: 'Accéder à la Plateforme Kubernetes' },
        accordionHeader: { pt: 'Arquitetura Kubernetes', en: 'Kubernetes Architecture', fr: 'Architecture Kubernetes' },
        accordions: [
          {
            title: { pt: 'Control Plane Gerido & Segurança RBAC', en: 'Managed Control Plane & RBAC Security', fr: 'Control Plane Managé & Sécurité RBAC' },
            description: {
              pt: 'A equipa da Angola Cables assegura a disponibilidade do control plane, backups de etcd, atualizações de versão e controlo granular de acesso.',
              en: 'Angola Cables engineers operate control plane availability, etcd backups, version upgrades, and fine-grained access policies.',
              fr: 'Nos équipes assurent la disponibilité du control plane, les sauvegardes etcd et le contrôle d’accès.',
            },
            bullets: [
              { pt: 'Isolamento de namespaces e controlo de acesso RBAC', en: 'Namespace isolation and fine-grained RBAC access control', fr: 'Isolation par namespace et contrôle d’accès RBAC' },
              { pt: 'Atualizações contínuas de segurança sem downtime', en: 'Rolling security updates with zero workload downtime', fr: 'Mises à jour de sécurité progressives sans interruption' },
            ],
          },
          {
            title: { pt: 'Rede, Observabilidade & Auto-Scaling', en: 'Networking, Observability & Auto-Scaling', fr: 'Réseau, Observabilité & Auto-Scaling' },
            description: {
              pt: 'Inclui ingress controllers, balanceamento de carga, métricas em tempo real e escalabilidade elástica de pods e nós para responder a picos de procura.',
              en: 'Built-in ingress controllers, load balancing, real-time telemetry, and elastic node/pod scaling for unpredictable demand spikes.',
              fr: 'Ingress controllers, équilibrage de charge, télémétrie temps réel et auto-scaling élastique.',
            },
            bullets: [
              { pt: 'Suporte a ingress controllers, load balancing e certificados TLS automáticos', en: 'Built-in ingress controllers, load balancing, and automated TLS', fr: 'Ingress controllers, équilibrage de charge et TLS automatisé' },
              { pt: 'Integração nativa com Prometheus, Grafana e pipelines CI/CD', en: 'Ready for Prometheus, Grafana, and automated CI/CD pipelines', fr: 'Prêt pour Prometheus, Grafana et vos pipelines CI/CD' },
            ],
          },
        ],
      },
      {
        id: 'storage',
        label: { pt: 'Storage-as-a-Service', en: 'Storage-as-a-Service', fr: 'Storage-as-a-Service' },
        icon: 'database',
        bannerImage: '/img/infraestrutura-cloud.webp',
        bannerPill: { pt: 'Armazenamento Cloud Escalável', en: 'Scalable Cloud Storage', fr: 'Stockage Cloud Évolutif' },
        kicker: { pt: 'Armazenamento Corporativo', en: 'Enterprise Storage', fr: 'Stockage Entreprise' },
        title: {
          pt: 'Armazenamento em nuvem elástico, redundante e de baixa latência sob demanda',
          en: 'Elastic, redundant, low-latency cloud storage on demand',
          fr: 'Stockage cloud élastique, redondant et à faible latence à la demande',
        },
        highlights: [
          {
            pt: 'Armazene grandes volumes de dados empresariais, arquivos media, analytics e backups com escalabilidade imediata e pagamento apenas pelo espaço utilizado.',
            en: 'Store enterprise datasets, media libraries, analytics lakes, and archives with instant elasticity and pay-as-you-grow efficiency.',
            fr: 'Stockez vos données d’entreprise, médias et archives avec élasticité immédiate et tarification à l’usage.',
          },
        ],
        industries: [
          { pt: 'Media & Broadcast', en: 'Media & Broadcast', fr: 'Médias & Diffusion' },
          { pt: 'Analytics & IA', en: 'Analytics & AI', fr: 'Analytics & IA' },
          { pt: 'Arquivos Corporativos', en: 'Enterprise Archives', fr: 'Archives Entreprise' },
        ],
        capabilities: [
          { pt: 'Camadas de armazenamento NVMe/SSD de alto IOPS e Object Storage compatível com S3', en: 'High-IOPS NVMe/SSD block tiers and S3-compatible Object Storage', fr: 'Tiers bloc NVMe/SSD hautes IOPS et Object Storage compatible S3' },
          { pt: 'Alta durabilidade com replicação automática e encriptação AES-256', en: 'High durability with automatic replication and AES-256 encryption', fr: 'Haute durabilité avec réplication automatique et chiffrement AES-256' },
          { pt: 'Acesso privado de alta velocidade a partir de servidores e nuvens híbridas', en: 'High-speed private access from compute nodes and hybrid clouds', fr: 'Accès privé haute vitesse depuis vos serveurs et clouds hybrides' },
        ],
        productRoute: '/product/storage-as-a-service',
        accordionHeader: { pt: 'Camadas de Armazenamento', en: 'Storage Tiers', fr: 'Niveaux de Stockage' },
        accordions: [
          {
            title: { pt: 'Block & File Storage (NVMe / SSD)', en: 'Block & File Storage (NVMe / SSD)', fr: 'Stockage Bloc & Fichier (NVMe / SSD)' },
            description: {
              pt: 'Volumes de elevada performance e baixo tempo de resposta desenhados para bases de dados críticas, ERPs e aplicações transacionais.',
              en: 'High-IOPS, low-latency block and file volumes engineered for mission-critical databases, ERPs, and transactional apps.',
              fr: 'Volumes bloc et fichier hautes IOPS conçus pour bases de données critiques et ERP.',
            },
            bullets: [
              { pt: 'Snapshots instantâneos e clonagem rápida de volumes', en: 'Instant snapshots and rapid volume cloning', fr: 'Snapshots instantanés et clonage rapide de volumes' },
              { pt: 'Expansão de capacidade online sem interrupção', en: 'Online capacity expansion with zero downtime', fr: 'Extension de capacité en ligne sans interruption' },
            ],
          },
          {
            title: { pt: 'Object Storage Compatível com S3', en: 'S3-Compatible Object Storage', fr: 'Object Storage Compatible S3' },
            description: {
              pt: 'Armazenamento massivamente escalável e económico para backups, ficheiros media, data lakes e arquivos regulamentares com API S3 padrão.',
              en: 'Massively scalable, cost-efficient storage for backups, media libraries, data lakes, and compliance archives over standard S3 APIs.',
              fr: 'Stockage massivement évolutif pour sauvegardes, médias et archives via API S3 standard.',
            },
            bullets: [
              { pt: 'Políticas automáticas de ciclo de vida e versionamento', en: 'Automated lifecycle policies and object versioning', fr: 'Politiques de cycle de vie automatisées et versionnage' },
              { pt: 'Sem investimento inicial em hardware (CAPEX zero)', en: 'Zero upfront hardware CAPEX with instant expansion', fr: 'Zéro investissement matériel initial (CAPEX zéro)' },
            ],
          },
        ],
      },
    ],
  };
}
