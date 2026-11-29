/* ============================================================
   CONTENIDO DEL PORTAFOLIO — edita aquí textos, fechas y stack.
   - experience: fechas de cada commit (mismo orden que es.exp / en.exp).
       start / end son texto libre. end: null => "Actual" / "Present".
   - es / en: todos los textos por idioma.
   - code: líneas de los dos archivos del stack. %0..%9 se sustituyen
       por los comentarios de es.gComment / en.gComment. {n} en okG = nº de dependencias.
   msg: mensaje que se rellena al abrir el correo (asunto + cuerpo) o WhatsApp.
   Los enlaces de contacto están en index.html (sección #contacto).
   ============================================================ */
window.CONTENT = {
  experience: [
    { hash: '7c2e91a', start: '11/2026', end: null },          // Banco Dondé
    { hash: '4b81d0f', start: '11/2026', end: null },          // Dacodes · Infonavit
    { hash: 'e09a3c5', start: '04/2025', end: '10/2026' },     // Fundación Rafael Dondé
    { hash: '19fd6e2', start: '01/2023', end: '04/2025' }      // Grupo Sisprovisa · 3Code
  ],
  certs: ['AWS Cloud Practitioner', 'Fortinet Cybersecurity', 'Scrum Fundamentals'],
  code: {
    gradle: [
      '%0', 'plugins {', '    kotlin("multiplatform")', '    id("com.android.application")', '}', '',
      'dependencies {',
      '    %1',
      '    implementation("lang:kotlin")', '    implementation("lang:swift")', '    implementation("lang:java")', '    implementation("lang:dart")', '',
      '    %2',
      '    implementation("org.jetbrains:kotlin-multiplatform")', '    implementation("net:ktor")         %9', '    implementation("kotlinx:coroutines-flow")', '    implementation("kotlinx:serialization")', '',
      '    %3',
      '    implementation("androidx.compose:jetpack-compose")', '    implementation("di:hilt")          %8', '    implementation("androidx:room")', '    implementation("androidx:biometric")', '    implementation("android:keystore")', '',
      '    %4',
      '    implementation("apple:swiftui")', '    implementation("apple:combine")', '    implementation("apple:swift-concurrency")', '    implementation("apple:core-data")', '    implementation("apple:keychain")', '    implementation("apple:local-authentication")', '',
      '    %5',
      '    implementation("arch:clean-architecture")', '    implementation("arch:mvvm")', '    implementation("arch:dependency-injection")', '    implementation("test:junit-xctest")', '',
      '    %6',
      '    implementation("dev.flutter:flutter")', '',
      '    %7',
      '    implementation("google:firebase")', '    implementation("shopify:mobile-sdk")', '    implementation("huawei:hms")', '    implementation("amazon:aws")',
      '}'
    ],
    pub: [
      '# didier.cahun — pubspec.yaml', 'name: didier_cahun', 'description: %P', '',
      'environment:', '  sdk: dart', '',
      'dependencies:', '  flutter:', '    sdk: flutter', '  firebase_core: any', '  shopify: any', '  huawei_hms: any', '  aws: any',
      '  flutter_secure_storage: any', '  local_auth: any'
    ]
  },
  es: {
    meta: {
      title: 'Didier Cahun · Senior Mobile Developer',
      description: 'Didier Cahun, Senior Mobile Developer en Mérida, México. Apps móviles seguras y escalables para banca: Android, iOS, Kotlin Multiplatform y Flutter.'
    },
    msg: { subject: 'Quiero empezar un proyecto contigo', body: 'Hola Didier, vi tu portafolio y me gustaría empezar un proyecto contigo. ¿Podemos platicar?' },
    skip: 'Saltar al contacto', navLabel: 'Secciones', nav1: 'Concepto', nav2: 'Stack', nav3: 'Experiencia', nav4: 'Contacto',
    langLabel: 'Idioma', toLight: 'Cambiar a tema claro', toDark: 'Cambiar a tema oscuro', cta: 'Escríbeme',
    heroOver: 'Senior Mobile Developer · Mérida, México',
    heroValue: 'Apps móviles seguras y escalables para banca y más.',
    heroSub: 'Construyo apps nativas y multiplataforma: de SDKs bancarios a apps de alcance nacional.',
    scrollHint: 'Desplaza: una lógica, dos plataformas',
    photoAlt: 'Retrato de Didier Cahun sentado junto a una ventana', photoCap: '// didier.jpg · pasa el cursor para verla a color',
    conceptOver: 'Concepto', conceptTitle: 'Una lógica, dos plataformas.', phaseLabel: 'Estado del teléfono',
    steps: [
      { tab: 'Android', title: 'Android nativo, al estilo Material You.', body: 'Kotlin, Jetpack Compose, Hilt y Coroutines. Interfaces que respetan la plataforma y aguantan muchos usuarios y equipos grandes.', tags: ['Kotlin', 'Jetpack Compose', 'Material 3'] },
      { tab: 'iOS', title: 'iOS nativo, con la claridad del vidrio.', body: 'Swift y SwiftUI con el mismo cuidado: navegación, accesibilidad y rendimiento propios de iOS, no una copia de Android.', tags: ['Swift', 'SwiftUI', 'iOS'] },
      { tab: 'Núcleo', title: 'Ábrelo: la lógica es una sola.', body: 'Con Kotlin Multiplatform comparto dominio, datos y seguridad, y mantengo la UI nativa. Con Flutter comparto también la interfaz. Elijo según el producto, no según la moda.', tags: ['Kotlin Multiplatform', 'Flutter', 'Ktor'] }
    ],
    stackTitle: 'Mis dependencias.', stackLead: 'Lo que uso a diario, declarado como lo leería un build. Cambia de archivo para ver el lado Flutter.', fileLabel: 'Archivo',
    gComment: ['// didier.cahun — stack', '// Lenguajes', '// Núcleo compartido (KMP)', '// Android', '// iOS', '// Arquitectura (ambas plataformas)', '// Flutter', '// Servicios', '// o Koin', '// o Retrofit'],
    pubDesc: '"Flutter + Dart en producción"',
    codeG: 'Archivo build.gradle.kts con el stack', codeP: 'Archivo pubspec.yaml con el stack de Flutter',
    okG: 'BUILD SUCCESSFUL · {n} dependencias resueltas', okP: 'Got dependencies!',
    expOver: 'Experiencia', expTitle: 'Historial de commits.', expLead: 'Lo más reciente arriba. Proyectos descritos en general, sin datos confidenciales.',
    present: 'Presente',
    exp: [
      { org: 'Banco Dondé', type: 'feat(banca):', title: 'SDK bancario y banca corporativa', body: 'Desarrollo de un SDK bancario reutilizable y de la banca corporativa móvil, con soporte multi-token y multiempresa.', tags: ['SDK', 'Multi-token', 'Multiempresa'] },
      { org: 'Dacodes · Infonavit', type: 'feat(android):', title: 'App Android a gran escala', body: 'Desarrollo y mantenimiento de una app Android de alcance nacional, con foco en estabilidad, rendimiento y entregas continuas.', tags: ['Android', 'Kotlin', 'Gran escala'] },
      { org: 'Fundación Rafael Dondé', type: 'feat(producto):', title: 'Dónde Móvil, cotizadores y e-commerce', body: 'Evolución de la app Dónde Móvil, cotizadores dentro de la app y una experiencia de e-commerce integrada con Shopify.', tags: ['Dónde Móvil', 'Cotizadores', 'Shopify'] },
      { org: 'Grupo Sisprovisa · 3Code', type: 'refactor(erp):', title: 'Migración de ARI-ERP a Kotlin Multiplatform', body: 'Migración de ARI-ERP a KMP para compartir lógica entre plataformas, y desarrollo de apps nativas Android e iOS.', tags: ['KMP', 'Android', 'iOS'] }
    ],
    secAndAi: 'Banca, seguridad e IA',
    secOver: 'Banca y seguridad', secTitle: 'La seguridad empieza en el primer commit.', secLead: 'En banca no hay segunda oportunidad. Estas prácticas van desde el diseño.',
    sec: [
      { title: 'Almacenamiento seguro', body: 'Llaves y credenciales en Android Keystore y iOS Keychain; nada sensible en texto plano.' },
      { title: 'Autenticación fuerte', body: 'Biometría, tokens y flujos multifactor pensados para banca corporativa.' },
      { title: 'Comunicación protegida', body: 'TLS, certificate pinning y manejo cuidadoso de sesiones.' },
      { title: 'Código endurecido', body: 'Ofuscación, detección de root/jailbreak y revisión de dependencias.' }
    ],
    aiOver: 'IA en mi flujo', aiTitle: 'IA en mi flujo de trabajo.', aiLead: 'La uso para avanzar más rápido, con criterio y con revisión.',
    ai: [
      { title: 'Agentes CLI', body: 'Agentes en terminal para explorar código, refactorizar y automatizar tareas repetitivas.' },
      { title: 'Skills reutilizables', body: 'Convierto procesos frecuentes en instrucciones reutilizables que el equipo puede compartir.' },
      { title: 'Pruebas y documentación', body: 'La IA propone pruebas y documentación; yo reviso cada línea antes de integrarla.' }
    ],
    aiQuote: '// La IA acelera. La responsabilidad sigue siendo mía.',
    certOver: 'Certificaciones',
    contactOver: 'Contacto', contactTitle: '¿Construimos tu próxima app?', contactLead: 'Cuéntame del proyecto o la vacante. Te respondo directamente.',
    copy: 'Copiar correo', copied: 'Copiado', copiedLive: 'Correo copiado al portapapeles',
    phone: 'Teléfono', footer: 'Mérida, Yucatán · Hecho con una sola lógica.', mbarMail: 'Correo',
    phoneUi: { aria: 'Teléfono ilustrado que cambia entre Android, iOS y un núcleo de lógica compartida', aHello: 'Buenos días', aBalance: 'Saldo disponible', aAccount: 'Cuenta empresarial', aSend: 'Transferir', aPay: 'Pagar', aMoves: 'Movimientos', home: 'Inicio', cards: 'Tarjetas', profile: 'Perfil', iHome: 'Inicio', iAccount: 'Cuenta principal', iDetail: 'Ver detalle', day: 'Día', week: 'Semana', month: 'Mes', glass: 'Vidrio · blur', core: 'Lógica compartida', kmp: 'lógica compartida, UI nativa', flutter: 'lógica + UI en Dart' }
  },
  en: {
    meta: {
      title: 'Didier Cahun · Senior Mobile Developer',
      description: 'Didier Cahun, Senior Mobile Developer in Mérida, Mexico. Secure, scalable mobile apps for banking: Android, iOS, Kotlin Multiplatform and Flutter.'
    },
    msg: { subject: "I'd like to start a project with you", body: "Hi Didier, I saw your portfolio and I'd like to start a project with you. Can we talk?" },
    skip: 'Skip to contact', navLabel: 'Sections', nav1: 'Concept', nav2: 'Stack', nav3: 'Experience', nav4: 'Contact',
    langLabel: 'Language', toLight: 'Switch to light theme', toDark: 'Switch to dark theme', cta: 'Email me',
    heroOver: 'Senior Mobile Developer · Mérida, Mexico',
    heroValue: 'Secure, scalable mobile apps for banking and beyond.',
    heroSub: 'I build native and cross-platform apps: from banking SDKs to nationwide apps.',
    scrollHint: 'Scroll: one logic, two platforms',
    photoAlt: 'Portrait of Didier Cahun sitting by a window', photoCap: '// didier.jpg · hover to see it in color',
    conceptOver: 'Concept', conceptTitle: 'One logic, two platforms.', phaseLabel: 'Phone state',
    steps: [
      { tab: 'Android', title: 'Native Android, Material You style.', body: 'Kotlin, Jetpack Compose, Hilt and Coroutines. Interfaces that respect the platform and hold up with many users and large teams.', tags: ['Kotlin', 'Jetpack Compose', 'Material 3'] },
      { tab: 'iOS', title: 'Native iOS, with the clarity of glass.', body: 'Swift and SwiftUI with the same care: navigation, accessibility and performance that feel like iOS, not a copy of Android.', tags: ['Swift', 'SwiftUI', 'iOS'] },
      { tab: 'Core', title: 'Open it: there is only one logic.', body: 'With Kotlin Multiplatform I share domain, data and security while keeping native UI. With Flutter I share the UI too. I pick by product, not by trend.', tags: ['Kotlin Multiplatform', 'Flutter', 'Ktor'] }
    ],
    stackTitle: 'My dependencies.', stackLead: 'What I use every day, declared the way a build would read it. Switch files to see the Flutter side.', fileLabel: 'File',
    gComment: ['// didier.cahun — stack', '// Languages', '// Shared core (KMP)', '// Android', '// iOS', '// Architecture (both platforms)', '// Flutter', '// Services', '// or Koin', '// or Retrofit'],
    pubDesc: '"Flutter + Dart in production"',
    codeG: 'build.gradle.kts file listing the stack', codeP: 'pubspec.yaml file listing the Flutter stack',
    okG: 'BUILD SUCCESSFUL · {n} dependencies resolved', okP: 'Got dependencies!',
    expOver: 'Experience', expTitle: 'Commit history.', expLead: 'Most recent first. Projects described in general terms, no confidential data.',
    present: 'Present',
    exp: [
      { org: 'Banco Dondé', type: 'feat(banking):', title: 'Banking SDK and corporate banking', body: 'Built a reusable banking SDK and the corporate mobile banking app, with multi-token and multi-company support.', tags: ['SDK', 'Multi-token', 'Multi-company'] },
      { org: 'Dacodes · Infonavit', type: 'feat(android):', title: 'Large-scale Android app', body: 'Development and maintenance of a nationwide Android app, focused on stability, performance and continuous delivery.', tags: ['Android', 'Kotlin', 'Large scale'] },
      { org: 'Fundación Rafael Dondé', type: 'feat(product):', title: 'Dónde Móvil, quote tools and e-commerce', body: 'Evolved the Dónde Móvil app, in-app quote tools and an e-commerce experience integrated with Shopify.', tags: ['Dónde Móvil', 'Quote tools', 'Shopify'] },
      { org: 'Grupo Sisprovisa · 3Code', type: 'refactor(erp):', title: 'ARI-ERP migration to Kotlin Multiplatform', body: 'Migrated ARI-ERP to KMP to share logic across platforms, and built native Android and iOS apps.', tags: ['KMP', 'Android', 'iOS'] }
    ],
    secAndAi: 'Banking, security and AI',
    secOver: 'Banking & security', secTitle: 'Security starts at the first commit.', secLead: 'Banking gives no second chances. These practices are there from design.',
    sec: [
      { title: 'Secure storage', body: 'Keys and credentials in Android Keystore and iOS Keychain; nothing sensitive in plain text.' },
      { title: 'Strong authentication', body: 'Biometrics, tokens and multi-factor flows built for corporate banking.' },
      { title: 'Protected traffic', body: 'TLS, certificate pinning and careful session handling.' },
      { title: 'Hardened code', body: 'Obfuscation, root/jailbreak detection and dependency review.' }
    ],
    aiOver: 'AI in my workflow', aiTitle: 'AI in my workflow.', aiLead: 'I use it to move faster, with judgment and review.',
    ai: [
      { title: 'CLI agents', body: 'Terminal agents to explore code, refactor and automate repetitive tasks.' },
      { title: 'Reusable skills', body: 'I turn frequent processes into reusable instructions the team can share.' },
      { title: 'Tests and docs', body: 'AI drafts tests and documentation; I review every line before it ships.' }
    ],
    aiQuote: '// AI speeds things up. The responsibility is still mine.',
    certOver: 'Certifications',
    contactOver: 'Contact', contactTitle: 'Shall we build your next app?', contactLead: 'Tell me about the project or the role. I reply personally.',
    copy: 'Copy email', copied: 'Copied', copiedLive: 'Email copied to clipboard',
    phone: 'Phone', footer: 'Mérida, Yucatán · Built with one logic.', mbarMail: 'Email',
    phoneUi: { aria: 'Illustrated phone switching between Android, iOS and a shared logic core', aHello: 'Good morning', aBalance: 'Available balance', aAccount: 'Business account', aSend: 'Transfer', aPay: 'Pay', aMoves: 'Activity', home: 'Home', cards: 'Cards', profile: 'Profile', iHome: 'Home', iAccount: 'Main account', iDetail: 'See details', day: 'Day', week: 'Week', month: 'Month', glass: 'Glass · blur', core: 'Shared logic', kmp: 'shared logic, native UI', flutter: 'logic + UI in Dart' }
  }
};
