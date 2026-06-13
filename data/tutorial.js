const actors = ["Publisher", "Header Bidding", "Google Ad Manager", "SSP", "Ad Exchange", "DSP", "Advertiser"];

const steps = [
  {
    id: "slot",
    title: "El Slot",
    short: "Slot",
    xp: 50,
    bannerState: "empty",
    activeActors: ["Publisher"],
    requests: [],
    objective: "Comprender que antes de que exista un anuncio, existe un espacio reservado para publicidad.",
    explanation: "El publisher define un hueco publicitario en la página. Ese hueco se llama slot. Tiene un tamaño, una posición y una unidad publicitaria asociada.",
    concepts: ["Ad Unit", "Inventario", "Tamaño 300x250", "Posición en página"],
    observation: "En una web real, primero identifica visualmente dónde podría ir el banner. Después confirma en DevTools si existe una llamada publicitaria asociada.",
    challenge: "Localiza un slot publicitario en Marca.com y anota su posición.",
    teacher: {
      analogy: "Es como reservar un escaparate en un centro comercial antes de decidir qué marca pondrá el cartel.",
      question: "¿Puede existir inventario aunque todavía no se haya servido ningún anuncio?",
      mistake: "Confundir el hueco publicitario con la creatividad final.",
      answer: "Sí. El slot es el espacio; la creatividad es el contenido que llega después."
    }
  },
  {
    id: "adcall",
    title: "El Ad Call",
    short: "Ad Call",
    xp: 70,
    bannerState: "loading",
    activeActors: ["Publisher", "Google Ad Manager"],
    requests: [
      {name:"gampad/ads?iu=/123/demo_300x250&sz=300x250&url=publisher-demo&correlator=829104", status:"200", type:"fetch", domain:"securepubads.g.doubleclick.net", size:"14.8 KB", time:"128 ms"}
    ],
    objective: "Entender que el navegador solicita un anuncio al ad server.",
    explanation: "El slot hace una llamada publicitaria. En Google Ad Manager suele aparecer como una petición GPT hacia securepubads.g.doubleclick.net con parámetros como iu, sz, url y correlator.",
    concepts: ["GPT", "gampad/ads", "iu", "sz", "correlator"],
    observation: "En DevTools reales, filtra por securepubads o gampad. Abre la petición y revisa Query String Parameters.",
    challenge: "Encuentra una llamada a securepubads.g.doubleclick.net.",
    teacher: {
      analogy: "El slot levanta la mano y pregunta: ¿qué anuncio pongo aquí?",
      question: "¿Por qué el parámetro sz es importante?",
      mistake: "Mirar solo el nombre de la petición y no revisar sus parámetros.",
      answer: "Porque indica qué tamaños admite ese hueco publicitario."
    }
  },
  {
    id: "header-bidding",
    title: "Header Bidding",
    short: "Header Bidding",
    xp: 90,
    bannerState: "loading",
    activeActors: ["Publisher", "Header Bidding", "SSP"],
    requests: [
      {name:"auction?bidder=sspA", status:"200", type:"xhr", domain:"pagead2.googlesyndication.com", size:"3.1 KB", time:"92 ms"},
      {name:"auction?bidder=sspB", status:"200", type:"xhr", domain:"track.example.com", size:"3.4 KB", time:"104 ms"},
      {name:"auction?bidder=sspC", status:"200", type:"xhr", domain:"track.example.com", size:"2.8 KB", time:"88 ms"}
    ],
    objective: "Visualizar la competencia previa a Google Ad Manager.",
    explanation: "Header Bidding permite que varios partners pujen antes de que GAM tome la decisión final. En esta simulación SSP B ofrece 1,15 €, SSP A 1,05 € y SSP C 0,95 €.",
    concepts: ["Prebid", "Client-side", "Server-side", "Bid response", "Competencia previa"],
    observation: "En una web real puedes ver muchas peticiones simultáneas a partners publicitarios antes o durante el ad call.",
    challenge: "Explica por qué SSP B gana la subasta previa aunque GAM todavía no haya decidido el anuncio final.",
    teacher: {
      analogy: "Antes de preguntar al director de ventas, varios compradores dejan una oferta sobre la mesa.",
      question: "¿Header Bidding sustituye a GAM?",
      mistake: "Pensar que el primer ganador ya es necesariamente el anuncio final.",
      answer: "No. Header Bidding aporta una puja candidata que GAM compara con otras líneas elegibles."
    }
  },
  {
    id: "gam",
    title: "Google Ad Manager",
    short: "GAM",
    xp: 90,
    bannerState: "loading",
    activeActors: ["Publisher", "Google Ad Manager", "Header Bidding"],
    requests: [
      {name:"gampad/ads?line_items=eligible", status:"200", type:"fetch", domain:"securepubads.g.doubleclick.net", size:"18.2 KB", time:"146 ms"}
    ],
    objective: "Comprender cómo GAM decide entre campañas directas, programáticas y remanente.",
    explanation: "GAM revisa campañas elegibles: Sponsorship, Direct Deal, Price Priority, AdSense y House. No siempre gana la puja más alta externa: influyen prioridad, elegibilidad, segmentación y reglas comerciales.",
    concepts: ["Sponsorship P4", "Direct Deal P6", "Price Priority P12", "AdSense P12", "House P16"],
    observation: "En GAM real, esta lógica se configura con line items, prioridades, segmentación, pacing y delivery.",
    challenge: "Ordena verbalmente qué líneas tienen más prioridad: Sponsorship, Price Priority y House.",
    teacher: {
      analogy: "GAM es el árbitro que decide si entra una campaña vendida directamente o una oportunidad programática.",
      question: "¿Por qué una campaña House no debería desplazar a una campaña vendida?",
      mistake: "Confundir prioridad con precio exclusivamente.",
      answer: "Porque House normalmente se usa para autopromoción o relleno cuando no hay demanda de mayor valor."
    }
  },
  {
    id: "yield",
    title: "Yield Manager",
    short: "Yield",
    xp: 80,
    bannerState: "loading",
    activeActors: ["Publisher", "Google Ad Manager", "SSP"],
    requests: [
      {name:"auction?floor=1.20&bid=0.95&result=rejected", status:"204", type:"xhr", domain:"googleads.g.doubleclick.net", size:"0.9 KB", time:"64 ms"}
    ],
    objective: "Entender que el publisher protege el valor de su inventario.",
    explanation: "El Yield Manager define reglas como precio suelo, viewability mínima o prioridad de canal. Si el floor es 1,20 € y Amazon DSP puja 0,95 €, la puja se rechaza.",
    concepts: ["Floor Price", "Viewability mínima", "Channel conflict", "Revenue management"],
    observation: "En reporting real, una puja rechazada puede no verse como una impresión servida. Hay que diferenciar oportunidad, puja, win e impresión.",
    challenge: "Explica por qué rechazar una puja puede ser buena decisión para el publisher.",
    teacher: {
      analogy: "No alquilas un escaparate premium por debajo del precio mínimo solo por llenarlo.",
      question: "¿Subir mucho el floor siempre aumenta ingresos?",
      mistake: "Creer que más precio suelo siempre significa más facturación.",
      answer: "No. Puede subir el CPM medio, pero también reducir fill rate e ingresos totales."
    }
  },
  {
    id: "ssp-exchange",
    title: "SSP y Exchange",
    short: "SSP & Exchange",
    xp: 80,
    bannerState: "loading",
    activeActors: ["Google Ad Manager", "SSP", "Ad Exchange", "DSP"],
    requests: [
      {name:"openrtb2/auction", status:"200", type:"xhr", domain:"googleads.g.doubleclick.net", size:"5.6 KB", time:"119 ms"}
    ],
    objective: "Ver cómo la oportunidad de compra viaja desde el publisher hacia la demanda.",
    explanation: "La SSP empaqueta la oportunidad publicitaria y la envía al exchange. El exchange la distribuye a DSPs que podrían estar interesados en comprar esa impresión.",
    concepts: ["Bid request", "Supply", "Marketplace", "Demand"],
    observation: "En DevTools no siempre verás todo el exchange, porque parte ocurre server-side. Lo importante es entender que el navegador muestra solo una parte del proceso.",
    challenge: "Diferencia en una frase SSP, Exchange y DSP.",
    teacher: {
      analogy: "SSP es el representante del soporte, Exchange es la plaza de mercado y DSP es el comprador profesional.",
      question: "¿Por qué parte del proceso no aparece claramente en DevTools?",
      mistake: "Esperar ver todo el ecosistema programático en el navegador.",
      answer: "Porque muchas decisiones ocurren entre servidores, fuera del navegador del usuario."
    }
  },
  {
    id: "dsp-rtb",
    title: "DSP y Subasta RTB",
    short: "DSP",
    xp: 100,
    bannerState: "loading",
    activeActors: ["Ad Exchange", "DSP", "Advertiser"],
    requests: [
      {name:"bid?dsp=dv360&cpm=1.20", status:"200", type:"xhr", domain:"ad.doubleclick.net", size:"1.2 KB", time:"45 ms"},
      {name:"bid?dsp=ttd&cpm=1.50", status:"200", type:"xhr", domain:"track.example.com", size:"1.4 KB", time:"51 ms"},
      {name:"bid?dsp=amazon&cpm=0.95", status:"204", type:"xhr", domain:"track.example.com", size:"0.8 KB", time:"43 ms"}
    ],
    objective: "Interpretar una subasta RTB sencilla.",
    explanation: "DV360 puja 1,20 €, The Trade Desk puja 1,50 € y Amazon DSP puja 0,95 €. Gana The Trade Desk porque ofrece el CPM más alto elegible.",
    concepts: ["CPM", "Bid", "Win notice", "Advertiser", "RTB"],
    observation: "En la práctica, el precio final puede depender del tipo de subasta y de reglas de mercado, no solo de una tabla simple.",
    challenge: "Responde: ¿por qué ganó The Trade Desk?",
    teacher: {
      analogy: "Tres anunciantes levantan la mano en una subasta muy rápida. El que más valora a ese usuario gana.",
      question: "¿Por qué un anunciante pagaría más por este usuario?",
      mistake: "Pensar que la puja es aleatoria.",
      answer: "Porque sus datos, objetivo de campaña o probabilidad de conversión justifican pagar más."
    }
  },
  {
    id: "creative",
    title: "Creatividad",
    short: "Creatividad",
    xp: 80,
    bannerState: "creative",
    activeActors: ["DSP", "Advertiser", "Publisher"],
    requests: [
      {name:"ad.html", status:"200", type:"document", domain:"ad.doubleclick.net", size:"8.7 KB", time:"83 ms"},
      {name:"creative.jpg", status:"200", type:"image", domain:"googleads.g.doubleclick.net", size:"42.1 KB", time:"112 ms"},
      {name:"creative.js", status:"200", type:"script", domain:"googleads.g.doubleclick.net", size:"12.4 KB", time:"96 ms"},
      {name:"iframe.html", status:"200", type:"document", domain:"ad.doubleclick.net", size:"3.2 KB", time:"71 ms"}
    ],
    objective: "Relacionar la creatividad visible con los assets descargados.",
    explanation: "El navegador descarga HTML, imagen, JavaScript e iframe. Lo que el usuario ve como un banner es en realidad una combinación de varios recursos.",
    concepts: ["HTML creativo", "Imagen", "JavaScript", "Iframe", "Asset"],
    observation: "Filtra en Network por Img, JS o Doc. Busca nombres de assets, tamaños y dominios de carga.",
    challenge: "Identifica qué petición corresponde a la imagen de la creatividad.",
    teacher: {
      analogy: "El anuncio no llega como una única pieza: llega como un pequeño kit montado en el navegador.",
      question: "¿Por qué una creatividad puede ralentizar una página?",
      mistake: "Pensar que el banner siempre es solo una imagen.",
      answer: "Porque puede incluir scripts, iframes, medición y llamadas adicionales."
    }
  },
  {
    id: "impression",
    title: "Impresión",
    short: "Impresión",
    xp: 80,
    bannerState: "served",
    activeActors: ["Publisher", "Advertiser"],
    requests: [
      {name:"impression?creative_id=cr_48291", status:"204", type:"ping", domain:"track.example.com", size:"0 B", time:"32 ms"}
    ],
    objective: "Diferenciar creatividad servida de impresión medida.",
    explanation: "Cuando el anuncio se sirve, se dispara un píxel de impresión. Ese evento registra que la creatividad ha sido entregada, aunque todavía no implica que haya sido visible según criterios de viewability.",
    concepts: ["Impression pixel", "Served impression", "Creative ID", "Tracking"],
    observation: "En DevTools, los píxeles suelen aparecer como peticiones muy pequeñas, a veces con status 204 y tamaño 0 B.",
    challenge: "Explica la diferencia entre descargar la creatividad y medir una impresión.",
    teacher: {
      analogy: "El cartel ya está colocado, pero todavía no sabemos si alguien lo ha visto bien.",
      question: "¿Impresión significa necesariamente impacto real?",
      mistake: "Equiparar impresión con viewability.",
      answer: "No. Una impresión servida no siempre cumple criterios de visibilidad."
    }
  },
  {
    id: "viewability",
    title: "Viewability",
    short: "Viewability",
    xp: 100,
    bannerState: "viewable",
    activeActors: ["Publisher", "Advertiser"],
    requests: [
      {name:"viewability?mrc=50_1s&creative_id=cr_48291", status:"204", type:"ping", domain:"track.example.com", size:"0 B", time:"36 ms"}
    ],
    objective: "Entender cuándo una impresión puede considerarse visible.",
    explanation: "Según el criterio habitual MRC para display, al menos el 50% del anuncio debe estar visible durante al menos 1 segundo. La simulación hace scroll y dispara el evento de viewability.",
    concepts: ["MRC", "50%", "1 segundo", "Viewport", "Medición"],
    observation: "Los eventos de viewability pueden depender de vendors de medición y scripts adicionales.",
    challenge: "Responde: ¿qué diferencia existe entre impresión y viewability?",
    teacher: {
      analogy: "No basta con poner el cartel; tiene que estar en una zona donde el usuario haya podido verlo.",
      question: "¿Por qué los anunciantes valoran la viewability?",
      mistake: "Creer que si se carga el banner ya fue visto.",
      answer: "Porque necesitan medir oportunidades reales de exposición, no solo entregas técnicas."
    }
  },
  {
    id: "click",
    title: "Click",
    short: "Click",
    xp: 120,
    bannerState: "clicked",
    activeActors: ["Publisher", "DSP", "Advertiser"],
    requests: [
      {name:"click?creative_id=cr_48291&redirect=1", status:"302", type:"document", domain:"ad.doubleclick.net", size:"0.6 KB", time:"42 ms"},
      {name:"landing-page", status:"200", type:"document", domain:"advertiser.example.com", size:"56.3 KB", time:"211 ms"}
    ],
    objective: "Seguir el recorrido final desde el banner hasta la landing.",
    explanation: "Al hacer clic, primero suele pasar por un click tracker. Después se produce una redirección 302 hacia la landing del anunciante. Ese recorrido permite medir el clic antes de enviar al usuario al destino final.",
    concepts: ["Click tracker", "302 redirect", "Landing page", "Medición de clic"],
    observation: "En Network, activa Preserve log antes de clicar para no perder la cadena de redirecciones.",
    challenge: "Explica el flujo completo de memoria: Slot → Header Bidding → GAM → SSP → Exchange → DSP → Creatividad → Impresión → Viewability → Click.",
    teacher: {
      analogy: "El clic pasa por un contador antes de abrir la tienda del anunciante.",
      question: "¿Por qué conviene activar Preserve log?",
      mistake: "Perder la redirección porque la página cambia demasiado rápido.",
      answer: "Porque mantiene el historial de peticiones durante la navegación posterior al clic."
    }
  }
];
