// TCC editorial research content.
// All entries are explicitly labelled as editorial demonstrations, not student submissions.
// Source links point to established public research organisations or repositories.
// Review links and licensing before republishing excerpts or datasets.

export const contentStatus = "EDITORIAL DEMO CONTENT — not student submissions or live community activity";

export const researchSparks = [
  {
    slug: "memory-and-music",
    discipline: "Neuroscience",
    category: "BRAIN & BEHAVIOUR",
    title: "Why can a song return you to a moment you thought you'd forgotten?",
    dek: "Music, emotion and memory are intertwined—but a vivid feeling is not the same thing as a perfect recording.",
    opening: "A few notes can bring back the atmosphere of a place, a person or a particular year. That experience raises a fascinating research question: what exactly is being retrieved when music makes a memory feel close again?",
    background: [
      "Autobiographical memory concerns events and experiences from a person's own life. It is reconstructive: remembering is not simply replaying an unchanged file.",
      "Music can act as a retrieval cue. Familiar songs may connect with people, places, periods of life and emotional states.",
      "Researchers distinguish between the vividness of a memory, the emotion it evokes and the accuracy of the details recalled. These are related but different outcomes."
    ],
    questions: [
      "Are familiar songs more effective memory cues than unfamiliar songs?",
      "Does emotional intensity predict how vivid a music-evoked memory feels?",
      "Do lyrics and melody act as different kinds of retrieval cues?"
    ],
    method: "A low-risk literature-based project could compare published studies and map how they define memory vividness, emotional response and autobiographical detail. A student-designed survey would need voluntary participation, privacy safeguards and adult review before collecting data from other people.",
    cautions: "A person's report that a memory feels vivid does not establish that every remembered detail is accurate. Avoid diagnosing participants or treating a small convenience sample as representative.",
    nextSteps: ["Define what counts as a music-evoked autobiographical memory.", "Compare how at least three studies measure vividness and emotion.", "Build a table separating findings, limitations and unanswered questions."],
    sources: [
      { label: "PubMed — music and autobiographical memory research", url: "https://pubmed.ncbi.nlm.nih.gov/?term=music+autobiographical+memory" },
      { label: "National Library of Medicine", url: "https://pubmed.ncbi.nlm.nih.gov/" },
      { label: "OpenAlex — discover related papers", url: "https://openalex.org/" }
    ]
  },
  {
    slug: "climate-cooling",
    discipline: "Climate Science",
    category: "CITIES & CLIMATE",
    title: "Could a city cool itself without using more electricity?",
    dek: "Shade, surface materials, vegetation and urban form all influence how heat moves through a city.",
    opening: "A city is not heated evenly. A shaded street, a dark roof and a tree-lined courtyard can experience very different conditions—even when they are close together. The research challenge is to understand which interventions help, where, and under what conditions.",
    background: [
      "Urban heat islands describe the tendency for built-up areas to be warmer than surrounding less-developed areas, although the size and pattern vary by place and time.",
      "Surface colour and material affect how much incoming sunlight is reflected or absorbed. Shade changes the amount of solar radiation reaching people and surfaces.",
      "Trees can provide shade and cool air through evapotranspiration, but performance depends on water availability, species, maintenance and local climate."
    ],
    questions: [
      "How do roof and pavement properties affect daytime surface temperature?",
      "When does tree shade provide benefits that reflective surfaces cannot?",
      "How do cooling strategies differ between humid and dry climates?"
    ],
    method: "Start with a literature review comparing cool roofs, cool pavements and urban greening. A computational extension could analyse openly available land-surface temperature data alongside land cover, while carefully separating surface temperature from air temperature.",
    cautions: "Satellite land-surface temperature is not the same as the air temperature people experience. Avoid claiming that one intervention works everywhere; water demand, glare, maintenance and local ecology matter.",
    nextSteps: ["Choose one city and define a clear spatial scale.", "Compare at least two cooling interventions using published evidence.", "Record the climate conditions and outcome measures in each source."],
    sources: [
      { label: "NASA Earth Observatory", url: "https://earthobservatory.nasa.gov/" },
      { label: "US EPA — Heat Island Effect", url: "https://www.epa.gov/heatislands" },
      { label: "NASA Earthdata", url: "https://www.earthdata.nasa.gov/" }
    ]
  },
  {
    slug: "ai-uncertainty",
    discipline: "AI & Society",
    category: "MACHINE LEARNING",
    title: "Can an AI recognise when it doesn't understand something?",
    dek: "A model's confidence, its accuracy and its ability to notice uncertainty are not interchangeable.",
    opening: "An AI system can produce a fluent answer even when the evidence is weak. Researchers therefore study calibration, uncertainty estimation and selective prediction: not just whether a model answers, but whether its confidence means anything.",
    background: [
      "A model is calibrated when predictions made with a stated confidence level are correct at approximately that rate over an appropriate set of cases.",
      "Uncertainty estimation attempts to represent limits in a prediction. Different methods capture different sources of uncertainty and can fail under distribution shift.",
      "Selective prediction allows a system to abstain or defer when its estimated risk is too high. The quality of abstention must be evaluated, not assumed."
    ],
    questions: [
      "Does calibration measured on familiar test data survive distribution shift?",
      "When does allowing a model to abstain improve reliability?",
      "Can a simple baseline identify uncertainty as well as a more complex method?"
    ],
    method: "A safe student project can use a small public classification dataset and compare a baseline classifier's confidence with its actual error rate. Keep a held-out test set, document data leakage risks and report calibration separately from accuracy.",
    cautions: "Do not use a toy benchmark to make claims about all AI systems. Avoid presenting confidence scores as proof that a system knows or understands something.",
    nextSteps: ["Choose a public, documented dataset.", "Define accuracy and calibration metrics before running experiments.", "Compare performance on in-distribution and deliberately shifted test examples."],
    sources: [
      { label: "Google Research — machine learning publications", url: "https://research.google/pubs/" },
      { label: "Papers with Code", url: "https://paperswithcode.com/" },
      { label: "OpenML datasets and experiments", url: "https://www.openml.org/" }
    ]
  },
  {
    slug: "microplastics-water",
    discipline: "Environmental Science",
    category: "WATER & MATERIALS",
    title: "Where do microplastics in freshwater actually come from?",
    dek: "Fibres, fragments and particles move through watersheds in ways that depend on land use and sampling methods.",
    opening: "A water sample can contain particles from many sources: urban runoff, wastewater, atmospheric deposition and the breakdown of larger plastics. Finding a particle is only the beginning; identifying its source is much harder.",
    background: [
      "Microplastics is a broad term commonly used for small plastic particles, but studies do not always use identical size cut-offs.",
      "Sampling, contamination control, filtration and particle identification methods strongly affect reported concentrations.",
      "Rivers connect landscapes to lakes and oceans, but particle transport is influenced by flow, sediment, infrastructure and weather."
    ],
    questions: [
      "How do studies define and measure microplastics in freshwater?",
      "Which sampling and identification methods produce comparable results?",
      "What evidence is needed to link a particle type to a particular source?"
    ],
    method: "Conduct a systematic-style comparison of published freshwater studies. Extract location, sampling volume, mesh or filter size, identification method and reported units into a comparison table.",
    cautions: "Do not compare concentration numbers without checking units and methods. Never collect or process potentially contaminated samples without appropriate supervision and laboratory safety procedures.",
    nextSteps: ["Write a precise definition and scope for the review.", "Create a data-extraction template before reading papers.", "Identify where methods prevent fair comparison."],
    sources: [
      { label: "NOAA Marine Debris Program", url: "https://marinedebris.noaa.gov/" },
      { label: "UNEP — plastic pollution", url: "https://www.unep.org/plastic-pollution" },
      { label: "Europe PMC", url: "https://europepmc.org/" }
    ]
  },
  {
    slug: "exoplanet-atmospheres",
    discipline: "Astronomy",
    category: "SPACE & OBSERVATION",
    title: "How can we learn what a planet's atmosphere contains from starlight?",
    dek: "Astronomers infer distant worlds from tiny changes in the light that reaches our telescopes.",
    opening: "An exoplanet is far too distant for us to scoop up a sample of its atmosphere. Instead, researchers study how starlight changes as a planet passes in front of its star, and how the planet and star emit or reflect light.",
    background: [
      "During a transit, a planet blocks a small fraction of its star's light. The depth and shape of the transit provide information about the system.",
      "Transmission spectroscopy studies wavelength-dependent changes in transit depth that may be associated with atmospheric absorption.",
      "Clouds, hazes, stellar activity and instrument effects can complicate interpretation. A spectral feature is not automatically evidence of life."
    ],
    questions: [
      "How does transit depth vary with wavelength?",
      "How can clouds and hazes make atmospheric interpretation difficult?",
      "What distinguishes a robust atmospheric detection from an uncertain feature?"
    ],
    method: "Use public educational light-curve or spectrum data to learn how measurements are plotted and interpreted. A literature project can compare how different studies describe uncertainty and alternative explanations.",
    cautions: "Avoid sensational claims about detecting life. Atmospheric composition claims depend on models, instrument limits and competing explanations.",
    nextSteps: ["Learn the geometry of a planetary transit.", "Find a published spectrum and identify its uncertainty range.", "Summarise at least one alternative explanation for a reported feature."],
    sources: [
      { label: "NASA Exoplanet Exploration", url: "https://exoplanets.nasa.gov/" },
      { label: "NASA Exoplanet Archive", url: "https://exoplanetarchive.ipac.caltech.edu/" },
      { label: "ESA Science", url: "https://www.esa.int/Science_Exploration/Space_Science" }
    ]
  },
  {
    slug: "antibiotic-resistance",
    discipline: "Microbiology",
    category: "MICROBES & MEDICINE",
    title: "How do bacteria share the ability to resist antibiotics?",
    dek: "Resistance can spread through evolution and the movement of genetic material—not just through the survival of one bacterium.",
    opening: "Antibiotic resistance is often described as bacteria becoming stronger. A more useful research picture is evolutionary: variation exists, selection changes which variants become common, and some resistance genes can move between bacteria.",
    background: [
      "Antibiotics create selection pressures. Resistant bacteria may survive and reproduce when susceptible bacteria are inhibited.",
      "Horizontal gene transfer allows genetic material to move between organisms through mechanisms such as conjugation, transformation and transduction.",
      "Resistance is specific to organisms, drugs and mechanisms. A bacterium is not simply 'resistant to all antibiotics'."
    ],
    questions: [
      "What evidence distinguishes mutation-based resistance from acquired resistance genes?",
      "How do plasmids contribute to the spread of resistance traits?",
      "How do surveillance studies track resistance patterns over time?"
    ],
    method: "Use a literature review and public surveillance reports to compare one organism–antibiotic pair across regions or time periods. Focus on data definitions and reporting coverage.",
    cautions: "This is a research-literacy topic, not a guide to culturing bacteria or testing antibiotics. Do not conduct microbial experiments outside an appropriately supervised and equipped laboratory.",
    nextSteps: ["Choose one organism and one antibiotic class as a narrow scope.", "Compare surveillance datasets and their sampling limitations.", "Diagram the difference between selection and gene transfer."],
    sources: [
      { label: "WHO — antimicrobial resistance", url: "https://www.who.int/health-topics/antimicrobial-resistance" },
      { label: "CDC — antibiotic resistance", url: "https://www.cdc.gov/antimicrobial-resistance/" },
      { label: "NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/" }
    ]
  },
  {
    slug: "urban-biodiversity",
    discipline: "Ecology",
    category: "NATURE IN CITIES",
    title: "Can small green spaces support biodiversity across a city?",
    dek: "A pocket park may be tiny, but its value depends on what lives there and how it connects to other habitats.",
    opening: "A city map often makes green spaces look like isolated islands. Ecologists ask whether these patches support species, provide stepping stones between habitats and contribute to ecological networks.",
    background: [
      "Habitat area, quality, edge effects and connectivity can influence which species use an urban green space.",
      "A small patch may support some species while being unsuitable for others. 'Biodiversity' needs a defined measure.",
      "Citizen-science observations can broaden coverage, but effort and detectability vary across locations."
    ],
    questions: [
      "Does patch connectivity explain species observations better than patch area alone?",
      "Which groups of organisms are represented in urban biodiversity datasets?",
      "How does observation effort bias citizen-science maps?"
    ],
    method: "Explore an open biodiversity occurrence dataset and compare observations with green-space maps for a carefully bounded area. Treat observations as records, not a complete census of all species present.",
    cautions: "Location data for rare or vulnerable species may be sensitive. Respect platform terms and avoid publishing precise locations where that could create risk.",
    nextSteps: ["Select a city and a taxonomic group.", "Inspect data coverage and observer effort.", "State clearly what presence-only records cannot tell you."],
    sources: [
      { label: "GBIF — Global Biodiversity Information Facility", url: "https://www.gbif.org/" },
      { label: "iNaturalist research-grade observations", url: "https://www.inaturalist.org/" },
      { label: "UN Biodiversity Lab", url: "https://unbiodiversitylab.org/" }
    ]
  },
  {
    slug: "mathematical-networks",
    discipline: "Mathematics",
    category: "PATTERNS & SYSTEMS",
    title: "What can a network reveal that a list cannot?",
    dek: "Networks help describe relationships: from transport routes to scientific collaboration and ecological interactions.",
    opening: "A list tells you which things exist. A network also records how they connect. Once relationships are represented as nodes and edges, mathematical questions about paths, centrality and communities become possible.",
    background: [
      "A graph consists of vertices (nodes) and edges (connections). Edges may be directed, weighted or constrained by time.",
      "Centrality measures describe different notions of importance; no single measure captures every kind of influence.",
      "Network structure can be shaped by how data were collected. Missing nodes or edges can change the conclusions."
    ],
    questions: [
      "How do degree and betweenness centrality describe different roles?",
      "How sensitive are network conclusions to missing edges?",
      "When does a visual cluster correspond to a meaningful community?"
    ],
    method: "Build a small network from a transparent public dataset, calculate two centrality measures and compare the nodes they identify. Document the graph construction choices.",
    cautions: "A network diagram is a model of selected relationships, not the full social or natural system. Avoid equating centrality with quality, authority or causal influence.",
    nextSteps: ["Define exactly what a node and edge represent.", "Choose measures before inspecting the results.", "Test whether conclusions change under a different graph definition."],
    sources: [
      { label: "NetworkX documentation", url: "https://networkx.org/documentation/stable/" },
      { label: "KONECT network datasets", url: "https://konect.cc/" },
      { label: "Stanford Network Analysis Project", url: "https://snap.stanford.edu/data/" }
    ]
  },
  {
    slug: "open-science-reproducibility",
    discipline: "Research Methods",
    category: "HOW SCIENCE WORKS",
    title: "Why can two careful studies reach different conclusions?",
    dek: "Replication, measurement choices, sample differences and uncertainty are part of how evidence develops.",
    opening: "When studies disagree, it does not automatically mean one team was careless. They may have studied different populations, used different measures or estimated an effect with different levels of uncertainty.",
    background: [
      "Reproducibility and replicability are used differently across fields, so researchers should state what they mean.",
      "Study design, sample size, measurement reliability and analysis choices all influence results.",
      "Pre-registration and transparent materials can make research decisions easier to inspect, though they do not guarantee a correct conclusion."
    ],
    questions: [
      "Which methodological differences explain disagreement between two studies?",
      "How do confidence intervals change the interpretation of an effect?",
      "What does sharing code and data make possible—and what does it not solve?"
    ],
    method: "Choose a pair of papers addressing a similar question. Compare population, design, variables, analysis and limitations in a structured evidence table.",
    cautions: "Do not label a study false simply because a later study differs. Avoid treating statistical significance as a measure of practical importance.",
    nextSteps: ["Choose one research question with at least two comparable studies.", "Extract design and measurement choices.", "Write a balanced synthesis explaining both agreement and disagreement."],
    sources: [
      { label: "Center for Open Science", url: "https://www.cos.io/" },
      { label: "Open Science Framework", url: "https://osf.io/" },
      { label: "EQUATOR Network reporting guidelines", url: "https://www.equator-network.org/" }
    ]
  },
  {
    slug: "solar-cell-materials",
    discipline: "Materials Science",
    category: "ENERGY & ENGINEERING",
    title: "What makes a solar-cell material efficient—and practical?",
    dek: "High efficiency is only one part of the story: stability, cost, manufacturing and material availability matter too.",
    opening: "A promising material can perform impressively in a small laboratory device and still face difficult questions about durability, scale-up or environmental impact. Materials research has to consider the whole path from a material property to a working technology.",
    background: [
      "A photovoltaic cell converts light into electrical energy. Its performance depends on optical, electronic and device-level properties.",
      "Power-conversion efficiency describes the fraction of incident light power converted to electrical power under specified test conditions.",
      "Stability, toxicity, supply chains, manufacturing and end-of-life handling affect whether a technology is practical."
    ],
    questions: [
      "How do researchers compare efficiency results measured under different conditions?",
      "What stability tests are used for emerging photovoltaic materials?",
      "How do life-cycle considerations change a material comparison?"
    ],
    method: "Compare review papers and certified device records for two photovoltaic material families. Extract test conditions, stability measures and stated limitations.",
    cautions: "Do not compare headline efficiency values without checking device area, illumination conditions, certification and publication date. Avoid treating laboratory records as commercial performance.",
    nextSteps: ["Choose two material families.", "Make a comparison table of efficiency, stability and processing constraints.", "Identify which trade-offs remain unresolved."],
    sources: [
      { label: "NREL — Best Research-Cell Efficiency Chart", url: "https://www.nrel.gov/pv/cell-efficiency.html" },
      { label: "NREL research", url: "https://www.nrel.gov/research/" },
      { label: "Materials Project", url: "https://materialsproject.org/" }
    ]
  },
  {
    slug: "language-and-learning",
    discipline: "Cognitive Science",
    category: "LANGUAGE & LEARNING",
    title: "Does the language of a problem change how we solve it?",
    dek: "Language, prior knowledge and representation can shape how people interpret a task.",
    opening: "The same mathematical or scientific problem can be presented in different words, diagrams or everyday contexts. Researchers investigate whether those representations change comprehension, strategy selection or the difficulty people experience.",
    background: [
      "Cognitive science studies mental processes using methods from psychology, linguistics, neuroscience and related fields.",
      "Problem representation can influence which features people notice and which strategies they try.",
      "Differences in language proficiency, familiarity and prior instruction can confound comparisons."
    ],
    questions: [
      "Do diagrams help equally across different types of problems?",
      "How does familiarity with a context affect problem-solving performance?",
      "Can wording change perceived difficulty without changing mathematical structure?"
    ],
    method: "A literature review can compare studies on problem representation and transfer. Any study involving people should be designed with appropriate adult oversight, informed consent and privacy protection.",
    cautions: "Do not infer intelligence from language fluency or test performance. A small classroom sample cannot support broad claims about language groups.",
    nextSteps: ["Define one type of problem and one representational change.", "Compare the measures used in existing studies.", "List plausible confounding variables before proposing a study."],
    sources: [
      { label: "Cognitive Science Society", url: "https://cognitivesciencesociety.org/" },
      { label: "ERIC education research database", url: "https://eric.ed.gov/" },
      { label: "PsyArXiv preprints", url: "https://psyarxiv.com/" }
    ]
  },
  {
    slug: "ocean-acidification",
    discipline: "Ocean Science",
    category: "OCEANS & CHANGE",
    title: "How does changing ocean chemistry affect marine life?",
    dek: "Ocean acidification changes seawater chemistry, but effects vary across organisms and environments.",
    opening: "The ocean absorbs some carbon dioxide from the atmosphere. That exchange changes seawater chemistry, including carbonate availability, which matters for organisms that build shells or skeletons from calcium carbonate.",
    background: [
      "When carbon dioxide dissolves in seawater, chemical reactions alter pH and carbonate chemistry.",
      "Organisms differ in sensitivity, and responses can depend on temperature, food availability, life stage and local conditions.",
      "Ocean acidification is not the same as all ocean pollution, and pH changes do not mean seawater becomes a strong acid."
    ],
    questions: [
      "Which marine organisms are most affected by changes in carbonate availability?",
      "How do warming and acidification interact in published experiments?",
      "How do researchers distinguish short-term laboratory responses from ecosystem-scale effects?"
    ],
    method: "Use open ocean chemistry datasets and review literature to compare changes in pH, pCO2 and aragonite saturation state across locations or time periods.",
    cautions: "Check units, sampling depth and instrument methods. Do not extrapolate one species' laboratory response to an entire ecosystem.",
    nextSteps: ["Learn the carbonate system variables used in the literature.", "Find one long-term observing dataset.", "Compare experimental and field evidence."],
    sources: [
      { label: "NOAA Ocean Acidification Program", url: "https://oceanacidification.noaa.gov/" },
      { label: "GOA-ON", url: "https://www.goa-on.org/" },
      { label: "NOAA National Centers for Environmental Information", url: "https://www.ncei.noaa.gov/" }
    ]
  }
];

export const editorialPosts = [
  {
    id: "editorial-01", label: "EDITORIAL DEMO", type: "QUESTION", discipline: "Neuroscience",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "A question about music and memory",
    body: "If two people hear the same song, why might one remember a whole afternoon while the other remembers almost nothing? Before proposing an explanation, what would we need to measure: familiarity, emotion, vividness, or the accuracy of the details?",
    prompt: "Which variable would you define first?",
    spark: "memory-and-music"
  },
  {
    id: "editorial-02", label: "EDITORIAL DEMO", type: "FIELD NOTE", discipline: "Climate Science",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "A city is not one temperature",
    body: "A satellite map of land-surface temperature can show striking contrasts across a city. But surface temperature is not the same as the air temperature at pedestrian height. That distinction changes what we can responsibly conclude.",
    prompt: "What additional measurement would make this comparison stronger?",
    spark: "climate-cooling"
  },
  {
    id: "editorial-03", label: "EDITORIAL DEMO", type: "METHODS NOTE", discipline: "AI & Society",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "Accuracy is not the whole reliability story",
    body: "Imagine two classifiers with similar accuracy. One is well calibrated; the other is confidently wrong on a particular subset. A useful experiment would inspect the errors, not just the overall score.",
    prompt: "How would you test whether confidence scores are meaningful?",
    spark: "ai-uncertainty"
  },
  {
    id: "editorial-04", label: "EDITORIAL DEMO", type: "SOURCE TRAIL", discipline: "Microbiology",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "Follow a resistance gene, not just a headline",
    body: "Antibiotic resistance involves evolution, selection and sometimes the movement of genetic material between bacteria. A good first reading trail separates those mechanisms instead of treating resistance as one process.",
    prompt: "Which mechanism would you like to understand first?",
    spark: "antibiotic-resistance"
  },
  {
    id: "editorial-05", label: "EDITORIAL DEMO", type: "DATA QUESTION", discipline: "Ecology",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "What does a biodiversity map leave out?",
    body: "A map of species observations is also a map of where people looked, what they noticed and what they uploaded. Absence of a record is not necessarily evidence that a species is absent.",
    prompt: "How could observation effort be represented?",
    spark: "urban-biodiversity"
  },
  {
    id: "editorial-06", label: "EDITORIAL DEMO", type: "RESEARCH NOTE", discipline: "Astronomy",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "A spectrum is evidence, not a postcard",
    body: "When astronomers interpret a distant planet's atmosphere, they work with wavelength-dependent measurements, uncertainties and models. A compelling graph still needs alternative explanations.",
    prompt: "What would make a spectral feature convincing?",
    spark: "exoplanet-atmospheres"
  },
  {
    id: "editorial-07", label: "EDITORIAL DEMO", type: "MATHEMATICAL MARGIN", discipline: "Mathematics",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "The answer depends on how you draw the network",
    body: "If a node represents a person, an edge might mean co-authorship, friendship or a shared project. Those are different networks, even if the same names appear in each.",
    prompt: "What exactly should an edge mean in your network?",
    spark: "mathematical-networks"
  },
  {
    id: "editorial-08", label: "EDITORIAL DEMO", type: "OPEN SCIENCE", discipline: "Research Methods",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "Two studies disagree. Now what?",
    body: "Before choosing a side, compare the samples, measurements, methods and uncertainty. Disagreement can reveal where a research question needs sharper definitions.",
    prompt: "Which methodological difference would you inspect first?",
    spark: "open-science-reproducibility"
  },
  {
    id: "editorial-09", label: "EDITORIAL DEMO", type: "ENGINEERING QUESTION", discipline: "Materials Science",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "The most efficient material may not be the most practical",
    body: "A device-level efficiency record is one metric. Stability, manufacturing, material supply and end-of-life handling are different parts of the engineering problem.",
    prompt: "Which trade-off should a comparison include?",
    spark: "solar-cell-materials"
  },
  {
    id: "editorial-10", label: "EDITORIAL DEMO", type: "THINKING ALOUD", discipline: "Cognitive Science",
    author: "The TCC Editorial Desk", handle: "tcc.editorial",
    title: "Same problem, different wording",
    body: "A problem can keep its mathematical structure while changing its language or context. Would people choose different strategies, or simply feel that one version is harder?",
    prompt: "How could you separate perceived difficulty from actual performance?",
    spark: "language-and-learning"
  }
];

export function getResearchSpark(slug) {
  return researchSparks.find((spark) => spark.slug === slug) || null;
}
