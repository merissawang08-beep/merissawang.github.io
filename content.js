// Edit this file to update the profile and add projects, publications, or blog posts.
// Each item has a unique id. For external links, supply a full HTTPS URL.
// No placeholder papers or posts are presented as actual work.
window.PORTFOLIO = {
  name: "Merissa Wang",
  initials: "MW",
  education: "University of California San Diego",
  major: "Bioinformatics",
  minor: "Computer Science",
  headline: "Bioinformatics undergraduate at UC San Diego",
  about: "I am an undergraduate student at the University of California San Diego, majoring in Bioinformatics and minoring in Computer Science. I am interested in applying computational approaches to questions in biology.",
  interests: ["Computational Biology", "Bioinformatics", "Genomics", "RNA-seq", "Data Science"],
  skills: ["Python", "R", "Java", "Linux", "RNA-seq analysis", "DEXSeq"],
  email: "", github: "", linkedin: "", scholar: "", cv: "",
  research: [{
    id:"rna-seq", title:"RNA-seq and differential exon usage", status:"In progress",
    summary:"Exploring exon-level expression and alternative exon usage through computational analysis of RNA sequencing data.",
    methods:["RNA-seq","DEXSeq","Quality control","R"],
    role:"Undergraduate research", description:"My current research training includes processing RNA-seq data and learning how to compare exon usage across biological conditions. Further details and results will be added when they are ready to share."
  }],
  projects: [{
    id:"rnaseq-workflow", title:"RNA-seq analysis workflow", category:"Bioinformatics", status:"In progress",
    summary:"Developing a reproducible workflow for RNA-seq data processing and exon-level analysis.",
    methods:["Linux","STAR","samtools","DEXSeq"], description:"This project focuses on building a reproducible analysis pipeline, including quality control, alignment, and preparation of exon-level data for downstream statistical analysis. Public code and outputs will be linked when available.", links:[]
  }],
  publications: [],
  posts: []
};
