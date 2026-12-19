// @ts-check
import {defineConfig} from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import starlightLinksValidator from 'starlight-links-validator';
import trailingSlashRedirects from './scripts/trailing-slash-redirects.mjs';

const SITE = 'https://docs.grillo.io';
const INTERCOM_APP_ID = 'hkgzlx5c';

/** @param {string} slug */
const overview = (slug) => ({
  slug,
  label: 'Overview',
  translations: {fr: 'Vue d’ensemble', es: 'Descripción general'},
});

export default defineConfig({
  site: SITE,
  // Same URLs as the Docusaurus site: /hardware/grillo-pulse, served from hardware/grillo-pulse.html.
  // 'preserve' writes page.html files like 'file', but keeps links and canonical URLs extensionless.
  trailingSlash: 'never',
  build: {format: 'preserve'},
  // Grillo Slide's dashboard became the Landslide plan in Grillo Cloud (December 2026).
  redirects: {
    '/slide-cloud': '/dashboard/landslide',
    '/slide-cloud/sites-and-devices': '/dashboard/landslide/sensors',
    '/slide-cloud/exports': '/dashboard/landslide/raw-data',
    '/slide-cloud/firmware-and-api': '/dashboard/landslide',
    '/fr/slide-cloud': '/fr/dashboard/landslide',
    '/fr/slide-cloud/sites-and-devices': '/fr/dashboard/landslide/sensors',
    '/fr/slide-cloud/exports': '/fr/dashboard/landslide/raw-data',
    '/fr/slide-cloud/firmware-and-api': '/fr/dashboard/landslide',
    '/es/slide-cloud': '/es/dashboard/landslide',
    '/es/slide-cloud/sites-and-devices': '/es/dashboard/landslide/sensors',
    '/es/slide-cloud/exports': '/es/dashboard/landslide/raw-data',
    '/es/slide-cloud/firmware-and-api': '/es/dashboard/landslide',
  },
  integrations: [
    // /page/ links (e.g. from newsletters) redirect to /page instead of a 404.
    trailingSlashRedirects(SITE),
    // Must come before Starlight so it sees ```mermaid blocks first.
    mermaid({
      theme: 'base',
      autoTheme: false,
      enableLog: false,
      mermaidConfig: {
        fontFamily: 'Geist, system-ui, sans-serif',
        flowchart: {curve: 'basis', htmlLabels: true},
      },
    }),
    starlight({
      title: 'Grillo Docs',
      locales: {
        root: {label: 'English', lang: 'en'},
        fr: {label: 'Français'},
        es: {label: 'Español'},
      },
      description: 'Earthquake and landslide monitoring made simple',
      favicon: '/favicon.svg',
      head: [
        {tag: 'link', attrs: {rel: 'icon', href: '/favicon.ico', sizes: '32x32'}},
        {tag: 'link', attrs: {rel: 'apple-touch-icon', href: '/apple-touch-icon.png'}},
        {tag: 'meta', attrs: {property: 'og:image', content: 'https://docs.grillo.io/img/grillo-cloud-social-structural-v1.jpg'}},
        {tag: 'meta', attrs: {name: 'twitter:image', content: 'https://docs.grillo.io/img/grillo-cloud-social-structural-v1.jpg'}},
        // Intercom Messenger boots itself from window.intercomSettings once the widget script loads.
        {
          tag: 'script',
          content: `window.intercomSettings={api_base:'https://api-iam.intercom.io',app_id:'${INTERCOM_APP_ID}'};`,
        },
        {tag: 'script', attrs: {src: `https://widget.intercom.io/widget/${INTERCOM_APP_ID}`, defer: true}},
      ],
      editLink: {baseUrl: 'https://github.com/grillo/grillo-docs/edit/main/'},
      customCss: ['./src/styles/grillo.css'],
      routeMiddleware: './src/routeData.ts',
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        SocialIcons: './src/components/SocialIcons.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        PageTitle: './src/components/PageTitle.astro',
        Search: './src/components/Search.astro',
      },
      plugins: [starlightLinksValidator({errorOnLocalLinks: false, errorOnInconsistentLocale: true})],
      sidebar: [
        {slug: 'index', label: 'Home', translations: {fr: 'Accueil', es: 'Inicio'}},
        {
          label: 'Start here',
          translations: {fr: 'Premiers pas', es: 'Primeros pasos'},
          items: [
            overview('getting-started'),
            'getting-started/what-is-grillo',
            'getting-started/choosing-your-sensor',
            {slug: 'hardware', label: 'All sensors', translations: {fr: 'Tous les capteurs', es: 'Todos los sensores'}},
          ],
        },
        {
          label: 'Grillo Pulse',
          collapsed: true,
          items: [
            overview('hardware/grillo-pulse'),
            'hardware/grillo-pulse/quick-start',
            'hardware/grillo-pulse/whats-in-the-box',
            'hardware/grillo-pulse/provisioning',
            'hardware/grillo-pulse/network-setup',
            'hardware/grillo-pulse/sim-card-setup',
            'hardware/grillo-pulse/physical-installation',
            'hardware/grillo-pulse/troubleshooting',
            'hardware/grillo-pulse/instrument-response',
          ],
        },
        {
          label: 'Grillo One',
          collapsed: true,
          items: [overview('hardware/grillo-one'), 'hardware/grillo-one/setup'],
        },
        {
          label: 'Grillo Slide',
          collapsed: true,
          items: [
            overview('hardware/grillo-slide'),
            'hardware/grillo-slide/sim-and-apn',
            'hardware/grillo-slide/installation',
            'hardware/grillo-slide/troubleshooting',
          ],
        },
        {
          label: 'Grillo Cloud',
          collapsed: true,
          items: [
            overview('dashboard'),
            'dashboard/account/creating-account',
            'dashboard/organizations',
            'dashboard/organizations/managing-members',
            'dashboard/plans',
            'dashboard/overview',
            'dashboard/billing',
          ],
        },
        {
          label: 'Sensors in Grillo Cloud',
          translations: {fr: 'Capteurs dans Grillo Cloud', es: 'Sensores en Grillo Cloud'},
          collapsed: true,
          items: [
            overview('dashboard/sensors'),
            'dashboard/sensors/adding-sensor',
            'dashboard/networks/creating-network',
            'dashboard/sensors/table-view',
            'dashboard/sensors/sensor-details',
            'dashboard/sensors/configuring-sensor',
            'dashboard/sensors/recording-mode',
            'dashboard/sensors/sensor-status',
            'dashboard/sensors/firmware-updates',
          ],
        },
        {
          label: 'Structural monitoring',
          translations: {fr: 'Surveillance des structures', es: 'Monitoreo estructural'},
          collapsed: true,
          items: [overview('modules/structural-health-monitoring'), 'dashboard/structures', 'dashboard/triggers', 'dashboard/alerts'],
        },
        {
          label: 'Earthquake detection',
          translations: {fr: 'Détection des séismes', es: 'Detección de sismos'},
          collapsed: true,
          items: [
            overview('events'),
            'events/event-catalog',
            'events/event-details',
            'events/shaking-maps',
            'events/live-map',
            'events/earthquake-alerts',
            'events/how-detection-works',
          ],
        },
        {
          label: 'Data',
          translations: {fr: 'Données', es: 'Datos'},
          collapsed: true,
          items: [
            'dashboard/data/waveforms',
            'dashboard/data/realtime-export',
            'dashboard/data/data-server',
            'dashboard/data/api',
          ],
        },
        {
          label: 'Landslide plan',
          translations: {fr: 'Forfait Landslide', es: 'Plan Landslide'},
          collapsed: true,
          items: [
            overview('dashboard/landslide'),
            'dashboard/landslide/live',
            'dashboard/landslide/sensors',
            'dashboard/landslide/movement',
            'dashboard/landslide/alerts',
            'dashboard/landslide/raw-data',
          ],
        },
        {
          label: 'Concepts',
          translations: {fr: 'Concepts', es: 'Conceptos'},
          collapsed: true,
          items: [
            'concepts/seismic-networks',
            'concepts/sensor-placement',
            'concepts/data-quality',
            'concepts/earthquake-early-warning',
            'concepts/landslide-monitoring',
            'concepts/iot-approach',
          ],
        },
        {
          label: 'Support',
          translations: {fr: 'Assistance', es: 'Soporte'},
          collapsed: true,
          items: ['support/faq', 'support/contact'],
        },
      ],
    }),
    react(),
  ],
});
