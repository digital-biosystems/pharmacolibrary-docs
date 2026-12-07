<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Phorbol&quot;}]"></div>

# Phorbol

- **generic name:** Phorbol
- **T3DB:** [T3D4069](http://www.t3db.ca/toxins/T3D4069) · **PubChem:** [CID 442070](https://pubchem.ncbi.nlm.nih.gov/compound/442070)

## About

Phorbol is a natural, plant-derived organic compound. It is a member of the tigliane family of diterpenes. Phorbol was first isolated in 1934 as the hydrolysis product of croton oil, which is derived from the seeds of the purging croton, Croton tiglium. …

- **Category:** Industrial/Workplace Toxin, Natural Toxin, Plant Toxin
- **Mechanism of toxicity:** The term 'phorbol' is used to describe the family of naturally occurring compounds that can be referred to as tigliane diterpenes. Phorbol esters are the tetracyclic diterpenoids generally known for their tumor promoting activity. …
- **Carcinogenicity:** Not listed by IARC.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4069">T3DB T3D4069</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 17673-25-5 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:8116">ChEBI 8116</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 01:24 | 44:21 | 0/0/0 | 0/0/0 | 0/0/0 | 654,743/35,149 | ollama / glm-5.3-flash | 45 | 6/39 | 45/0 | 0 |

## Coverage

- **PubMed hits:** 772 matched, 241 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Müller_1990.pdf` | Müller G et al., Toxicokinetics of tumor promoters of mo…, Carcinogenesis (1990) | popPK | 6 | [10.1093/carcin/11.7.1127](https://doi.org/10.1093/carcin/11.7.1127) | [2372872](https://pubmed.ncbi.nlm.nih.gov/2372872) | In vitro metabolic (esterolysis) rates of phorbol esters by mouse liver microsomes are toxicokinetically relevant, but no numeric values (Vmax, Km, rates) appear in the evidence text. |
| `Hajnóczky_1992.pdf` | Hajnóczky G et al., Angiotensin-II inhibits Na+/K+ pump in…, Endocrinology (1992) | pd | 4 | [10.1210/endo.130.3.1311245](https://doi.org/10.1210/endo.130.3.1311245) | [1311245](https://www.ncbi.nlm.nih.gov/pubmed/1311245) | metadata signals extractable PD data (IC50) |
| `Vafadari_2013.pdf` | Vafadari R et al., Genetic polymorphisms in ABCB1 influenc…, Therapeutic drug monitoring (2013) | pgx | 8 | [10.1097/FTD.0b013e31828c1581](https://doi.org/10.1097/FTD.0b013e31828c1581) | [23743668](https://www.ncbi.nlm.nih.gov/pubmed/23743668) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Dusseaux_2011.pdf` | Dusseaux M et al., Human MAIT cells are xenobiotic-resista…, Blood (2011) | pgx | 5 | [10.1182/blood-2010-08-303339](https://doi.org/10.1182/blood-2010-08-303339) | [21084709](https://www.ncbi.nlm.nih.gov/pubmed/21084709) | metadata signals extractable PGX data (ABCB1) |
| `Nebert_1993.pdf` | Nebert DW et al., Role of the Ah receptor and the dioxin-…, Annals of the New York Acad… (1993) | pgx | 5 | [10.1111/j.1749-6632.1993.tb35928.x](https://doi.org/10.1111/j.1749-6632.1993.tb35928.x) | [8395783](https://www.ncbi.nlm.nih.gov/pubmed/8395783) | metadata signals extractable PGX data (CYP1A1) |

<sub>queue written 2026-12-06 01:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Alcover_1992 | not_relevant | 0 | 0 | Phorbol esters are only used as a comparison condition for B cell adhesion; no gene variant affects a PK/PD parameter. |
| popPK | Antonini_2000 | irrelevant | 0 | 0 | Phorbol (as PMA) appears only as an analytical stimulant for chemiluminescence; the subject substance is silica with no phorbol kinetic parameters. |
| popPK | Armstrong_2018 | irrelevant | 0 | 0 | Phorbol ester (PMA) appears only as a NET stimulation reagent; no toxicokinetic parameters for phorbol are reported. |
| popPK | Bacher_1991 | irrelevant | 0 | 0 | The paper is about a PKC-related gene's molecular characterization; phorbol esters appear only as kinase modulators, with no kinetic parameters. |
| PGx | Bassan_2008 | not_relevant | 0 | 0 | No gene variant/genotype studied; phorbol ester only used pharmacologically, no pharmacogenomic PK/PD effect. |
| PGx | Batchev_1986 | not_relevant | 3 | 4 | Variant cell lines differ in phorbol-induced responses (PD-like), but no gene variant/genotype nor fitted PK/PD effect size is reported. |
| popPK | Bauman_2000 | irrelevant | 0 | 0 | Phorbol esters are used only as experimental PKC-activating reagents in an in vitro biochemistry study; no toxicokinetic parameters for phorbol are reported. |
| popPK | Baumeister_1998 | irrelevant | 0 | 0 | Phorbol esters appear only as regulatory promoter elements (TRE) in receptor gene expression; no toxicokinetic parameters for phorbol are reported. |
| PGx | Berber_2017 | not_relevant | 0 | 0 | Phorbol myristate acetate is merely a laboratory stimulant in cell assays, not a drug with a gene-variant effect on its PK/PD parameters. |
| popPK | Blaineau_1984 | irrelevant | 0 | 0 | Phorbol ester appears only as a differentiation inducer in cell biology; no kinetic parameters for phorbol. |
| PGx | Brady_2006 | not_relevant | 1 | 3 | Phorbol ester is only a positive-control stimulus for COX-2/PGE2 induction, not a drug with a measured PK/PD pharmacogenomic effect. |
| popPK | Brant_1995 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as a pharmacological modulator of NHE3 function, with no toxicokinetic parameters for phorbol itself. |
| popPK | Brown_1999 | irrelevant | 0 | 0 | Phorbol (as PMA) appears only as a mitogen/stimulant in cell signalling experiments, with no toxicokinetic parameters of any kind. |
| popPK | Brunet_2011 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a PKC-activating reagent in cell-culture experiments on HDL uptake; no toxicokinetic parameters for phorbol are reported. |
| PGx | Budak_2005 | not_relevant | 1 | 2 | Phorbol is used only as a differentiation stimulus; no gene variant effect on phorbol PK/PD parameters is reported. |
| popPK | Busch_1998 | irrelevant | 0 | 0 | Phorbol ester appears only as a pharmacological activator of the Na+/H+ exchanger; no toxicokinetic parameter for phorbol is reported. |
| popPK | Cantwell_1997 | irrelevant | 0 | 0 | Phorbol ester is used only as an in vitro stimulant reagent; no kinetic parameters for phorbol are reported. |
| popPK | Carlsen_2015 | irrelevant | 0 | 0 | Phorbol myristate acetate is used only as a cell-activation reagent in mouse neutrophil infection assays; no toxicokinetic parameters for phorbol are reported. |
| popPK | Chandra_2005 | irrelevant | 1 | 1 | Phorbol ester (PMA) is used only as aPKC modulator; kinetic parameters (CDF clearances) belong to a different substrate, not phorbol. |
| popPK | Chiang_2022 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a NETosis-stimulating reagent; no toxicokinetic parameters for phorbol are reported. |
| popPK | Chicca_2018 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as a laboratory stimulant/reagent for neutrophil NET assays; no toxicokinetic parameters of phorbol are reported. |
| PGx | Chotani_1997 | not_relevant | 0 | 0 | Phorbol ester is a stimulant of FGF-1 transcript expression, not a drug with reported PK/PD parameters or gene-variant effects. |
| popPK | Chroneos_1995 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as an in vitro regulator of receptor binding, with no toxicokinetic parameters for phorbol itself. |
| popPK | Chung_2016 | irrelevant | 0 | 0 | Phorbol myristate acetate (PMA) appears only as an in vitro reagent to induce NETosis, with no kinetic parameters for phorbol reported. |
| popPK | Cosentino_2000 | irrelevant | 0 | 0 | Phorbol only appears as phorbol myristate acetate, a stimulant reagent in neutrophil assays, with no kinetic parameters for phorbol. |
| popPK | Cowan_2005 | irrelevant | 1 | 2 | Phorbol ester is only used as a cell-signaling stimulus; no toxicokinetic parameters for phorbol (half-life, clearance, etc.) are reported. |
| PGx | Cummins_2001 | not_relevant | 1 | 1 | Phorbol ester (TPA) is used only as an inducer in vitro; no gene variant/genotype effect on phorbol PK/PD is reported. |
| PGx | Curtis_2016 | not_relevant | 0 | 0 | Phorbol (PMA) is only used as a macrophage activator; the hemA variant's effects are on bacterial antibiotic tolerance/survival, not a PK/PD parameter of phorbol. |
| PGx | Damiani_1980 | not_relevant | 2 | 3 | Cell-line variants selected for defective phorbol response, not a genetic variant affecting PK/PD parameters of phorbol in a pharmacogenomic sense. |
| popPK | Dasgupta_2008 | irrelevant | 0 | 0 | Phorbol ester appears only as a stimulant of THP-1 macrophages; no kinetic parameters for phorbol are reported. |
| popPK | Dash_2015 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as an analytical/stimulatory reagent for leucocyte stimulation, with no toxicokinetic parameters. |
| popPK | Deng_2012 | irrelevant | 0 | 0 | Phorbol myristate appears only as a reagent/exposure inducer of syndecan-1 shedding; no toxicokinetic parameters for phorbol are reported or numeric values present. |
| PGx | Deutsch_1988 | not_relevant | 1 | 2 | The paper studies DNA response elements mediating phorbol ester–driven transcription in cell lines; no gene variant effect on a PK or PD parameter of phorbol is reported. |
| PGx | Devappa_2013 | not_relevant | 0 | 0 | No genetic variant or genotype of a human subject is studied; only plant genotype and toxicity outcomes are reported, with no pharmacogenomic PK/PD effect on phorbol. |
| PGx | Dusseaux_2011 | not_relevant | 0 | 0 | The paper studies MAIT cell biology and xenobiotic resistance, with no pharmacogenomic effects on PK/PD parameters of phorbol reported. |
| popPK | Dustin_1986 | irrelevant | 0 | 0 | Phorbol ester (PMA) appears only as a cell-stimulation reagent in an immunology paper; no kinetic parameters for phorbol are reported. |
| popPK | Elenius_1997 | irrelevant | 0 | 0 | Phorbol ester is only a laboratory tool used to stimulate receptor processing; no toxicokinetic parameters for phorbol are reported. |
| PGx | Evans_2007 | not_relevant | 0 | 0 | Phorbol (PMA) is used only as a PKC agonist tool compound; no gene variant/genotype effect on any PK or PD parameter of phorbol is reported. |
| popPK | Fadeel_1998 | irrelevant | 0 | 0 | Phorbol ester (PMA) is used only as a cell-activation reagent in an apoptosis study; no toxicokinetic parameters (half-life, rate constants, partitioning, PBPK model) of phorbol are reported. |
| popPK | Fan_2012 | irrelevant | 0 | 0 | Phorbol ester is only a cell-stimulation reagent in vitro; no toxicokinetic parameters of phorbol are reported. |
| PGx | Fearon_1985 | not_relevant | 1 | 5 | Paper discusses complement receptor genetics and phorbol ester modulation of CR1 function, not gene variants altering PK/PD parameters of phorbol itself. |
| popPK | Frings_2002 | irrelevant | 0 | 0 | Phorbol ester (PMA) is only an activating reagent in cell-culture experiments; no kinetic parameters for phorbol are reported. |
| popPK | Gegelashvili_1997 | irrelevant | 0 | 0 | Phorbol esters appear only as a listed regulatory compound in a review of glutamate transporters, with no toxicokinetic parameters of phorbol. |
| popPK | Ghosh_2023 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a reagent to differentiate THP-1 macrophages; no toxicokinetic parameters reported. |
| popPK | Gibbs_1990 | irrelevant | 0 | 0 | Phorbol (as PMA) is used only as an analytical/biological reagent to activate neutrophils in an in vitro permeability assay; no toxicokinetic parameters for phorbol are reported. |
| popPK | Gorgojo_2017 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a laboratory stimulant/positive control for neutrophil ROS and NETs assays; no toxicokinetic parameters for phorbol are reported. |
| popPK | Greve_1999 | irrelevant | 0 | 0 | Phorbol (PMA) is only an in-lab granulocyte stimulus; no kinetic parameters of phorbol are reported. |
| PGx | Gür_2026 | not_relevant | 0 | 0 | Phorbol (PMA) is only used as a lab stimulant, not a drug; no gene variant effect on its PK/PD is reported. |
| popPK | Hallstrand_2004 | irrelevant | 0 | 0 | Phorbol myristate acetate appears only as an in vitro laboratory stimulus for IFN-gamma assays, with no kinetic parameters for phorbol reported. |
| PGx | Hamburg_2026 | not_relevant | 0 | 0 | Phorbol (PMA) is only a cell-differentiation reagent, not a drug with PK/PD parameters; no gene variant effect on phorbol disposition is reported. |
| popPK | Han_2005 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate is used only as a PKC depletion reagent in an in vitro IgA/TGF-β study; no kinetic parameters for phorbol are reported. |
| PGx | Han_2016 | not_relevant | 0 | 0 | Phorbol-12-myristate 13-acetate is only a laboratory stimulant in flow cytometry assays, not a drug whose PK/PD parameters were studied; ABCB1 polymorphism related only to tacrolimus and showed no effect. |
| PGx | Haskamp_2020 | not_relevant | 2 | 3 | Phorbol (PMA) is merely a laboratory stimulus for NET formation, not a therapeutic drug; MPO genotype alters NET response but no pharmacokinetic/pharmacodynamic drug parameter is reported. |
| PGx | Hassan_2003 | not_relevant | 1 | 3 | Paper studies ethanol regulation of DBH gene transcription in cell culture; phorbol esters are only tool compounds, no gene variant effects on phorbol PK/PD parameters are reported. |
| popPK | Hattori_1997 | irrelevant | 0 | 0 | Phorbol ester is used only as a neutrophil stimulant; the kinetic/IC50 parameters pertain to local anesthetics, not phorbol. |
| popPK | Havill_1984 | irrelevant | 0 | 0 | PMA is used only as a lung-injury inducing agent in an alveolar fluid clearance study in sheep, with no kinetic parameters for phorbol itself. |
| popPK | He_1998 | irrelevant | 0 | 0 | This is a biochemical review of PKC isoenzymes; phorbol appears only as a binding-site term with no kinetic parameters. |
| popPK | Healy_2006 | irrelevant | 1 | 2 | Phorbol (as TPA) is only a mutagenicity test agent in an in vitro assay; no kinetic parameters (half-life, rates, Vmax/Km, etc.) are reported. |
| popPK | Heo_2023 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as an inflammatory inducer in cell culture; the subject substance is ginsenoside Rg5 and no kinetic parameters for phorbol are reported. |
| popPK | Higuchi_1988 | irrelevant | 0 | 0 | Phorbol ester is used only as a PKC-activating experimental reagent; no toxicokinetic parameters reported. |
| popPK | Holland_1994 | irrelevant | 0 | 0 | Phorbol appears only as phorbol myristate acetate, an in vitro stimulant reagent used in assays, with no toxicokinetic parameters. |
| popPK | Howard_1992 | irrelevant | 0 | 0 | Phorbol (as PMA) is only used as a cell-activation reagent; there are no kinetic parameters for phorbol of any kind. |
| popPK | Hu_1995 | irrelevant | 0 | 0 | Phorbol (as PMA) is only a PKC-activating reagent in a rat angiogenesis efficacy study, with no toxicokinetic parameters. |
| PGx | Hui_1997 | not_relevant | 2 | 3 | Phorbol ester is merely a PKC activation tool, not a drug whose PK/PD parameter is modified by a genotype; the paper concerns 13-HODE uptake differences between SHE cell phenotypes. |
| PGx | Huizinga_1990 | not_relevant | 1 | 1 | Phorbol (PMA) is only used as a neutrophil stimulant causing FcRIII release; no gene variant affects a PK/PD parameter of phorbol itself. |
| popPK | Ishibashi_1993 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as an experimental reagent to modulate PKC in cell culture; no kinetic parameters of phorbol are reported. |
| PGx | Jakob_1995 | not_relevant | 0 | 0 | PMA is a chemical stimulant, not a drug with PK/PD parameters; no pharmacogenomic effect reported. |
| popPK | Jamieson_2005 | irrelevant | 0 | 0 | Phorbol ester is used only as an inflammatory inducer in mice; no kinetic parameters for phorbol are reported. |
| popPK | Janic_2008 | irrelevant | 0 | 0 | Phorbol (TPA) is only a differentiation reagent for THP-1 cells; no toxicokinetic parameters for phorbol are reported. |
| popPK | Jareo_1996 | irrelevant | 0 | 0 | Phorbol myristate acetate is used only as a stimulant/reagent in an immunology assay; no toxicokinetic parameters for phorbol are reported. |
| popPK | Jin_2021 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate is used only as a pharmacological PKC agonist tool; no toxicokinetic parameters of phorbol are reported. |
| popPK | Johansson_2004 | irrelevant | 0 | 0 | Phorbol myristate acetate appears only as a stimulant reagent for cell experiments; no kinetic parameters for phorbol are reported. |
| popPK | Jones_1991 | irrelevant | 0 | 0 | Phorbol ester appears only as an in vitro stimulation reagent in an immunology paper; no kinetic parameters are reported. |
| popPK | Jung_2022 | irrelevant | 0 | 2 | Phorbol (PMA) appears only as a stimulus/co-exposure; the kinetic half-lives and rate constants belong to 89Zr-PD-1 IgG, not to phorbol itself. |
| PGx | Kalalinia_2012 | not_relevant | 1 | 1 | TPA is used as an inducer of ABCG2/COX-2 expression, not as the studied drug, and no gene variant/genotype effect on phorbol PK or PD parameters is reported. |
| popPK | Kalandadze_2002 | irrelevant | 0 | 0 | Phorbol ester is used only as an experimental PKC activator in cell cultures; no toxicokinetic parameters for phorbol are reported. |
| popPK | Kamo_2017 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as a reagent to stimulate PGE2 synthesis in vitro; no toxicokinetic parameters for phorbol itself are reported. |
| popPK | Kaplan_1986 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kataura_2021 | irrelevant | 0 | 0 | Phorbol ester (PMA) appears only as a PKC activator tool compound in in vitro cell assays; no toxicokinetic parameters for phorbol are reported. |
| PGx | Kato_2022 | not_relevant | 1 | 1 | Phorbol 12-myristate 13-acetate is used only as a differentiation reagent; no gene variant effects on PK/PD of phorbol are reported. |
| popPK | Kelsey_2017 | irrelevant | 0 | 0 | Phorbol esters appear only as biochemical ligands in cell signaling studies; no toxicokinetic parameter of any kind is reported. |
| PGx | Kiss_1997 | not_relevant | 5 | 6 | Cell-variant differences in PMA-induced PLD responses describe downstream signaling effects on phospholipid hydrolysis, not a gene variant altering a PK/PD parameter of phorbol in a quantitatively fitted way. |
| popPK | Kohler_2016 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a reagent to differentiate THP-1 cells; no kinetic parameters for phorbol are reported. |
| popPK | Kovar_2009 | irrelevant | 0 | 0 | Phorbol ester is only a glucose-transport activator in the imaging-agent study; no toxicokinetic parameters for phorbol. |
| popPK | Kremserová_2022 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as an in-vitro cell-death stimulus, no toxicokinetic parameters for phorbol reported. |
| popPK | Lavigne_2007 | irrelevant | 0 | 0 | Phorbol esters appear only as an assay stimulus/comparator for PMN respiratory burst; no toxicokinetic parameters for phorbol are reported. |
| popPK | Lavoie_2005 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Leonard_1987 | irrelevant | 0 | 0 | Phorbol ester appears only as one of several tested agents in a cell biology study with no toxicokinetic parameters for phorbol. |
| popPK | Li_2007 | irrelevant | 0 | 0 | Phorbol ester is only an in vitro stimulant for neutrophil superoxide assays; no toxicokinetic parameters for phorbol are reported. |
| PGx | Li_2010 | not_relevant | 0 | 0 | Study reports P-gp transport effects on ingenol-3-angelate, not phorbol; no gene variant/genotype effect on a PK/PD parameter of phorbol is reported. |
| popPK | Li_2013 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a pharmacological pre-treatment reagent to stimulate phagocytosis; no toxicokinetic parameters for phorbol are reported. |
| PGx | Li_2019 | not_relevant | 0 | 0 | Phorbol esters are only used as inflammatory stimuli; no genetic or transporter genotype effects on phorbol PK/PD parameters are reported. |
| popPK | Liu_1995 | irrelevant | 0 | 0 | Phorbol ester appears only as a cell-culture stimulus; no kinetic parameters of phorbol are measured. |
| popPK | Lu_2023 | irrelevant | 0 | 0 | Phorbol myristate acetate appears only as a reagent to differentiate THP-1 cells; no kinetic parameters for phorbol are reported. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | PMA (phorbol ester) is used only as a neutrophil activator/reagent; no toxicokinetic parameters for phorbol are reported. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | Phorbol appears only as part of the PMA used to stimulate neutrophils; the paper contains no toxicokinetic parameters for phorbol itself. |
| popPK | Mackay_1988 | irrelevant | 0 | 0 | Phorbol esters appear only as a stimulation reagent; no kinetic parameters for phorbol are reported. |
| popPK | Makowske_1986 | irrelevant | 0 | 0 | Phorbol ester (PMA) appears only as a cell-treatment reagent; no kinetic parameters are reported. |
| PGx | Malik_2015 | not_relevant | 2 | 3 | Phorbol ester is only used to differentiate U937 cells; no gene variant effect on phorbol PK/PD is reported. |
| PGx | Mandla_1990 | not_relevant | 1 | 1 | Phorbol (PMA) is used as a pharmacological PKC activator, not a drug; effects are enzyme activity changes, not genotype-associated PK/PD parameters. |
| PGx | Marques_2026 | not_relevant | 0 | 0 | This is a plant breeding/metabolism study on Jatropha oil and phorbol ester accumulation, not a pharmacokinetic or pharmacodynamic effect of phorbol as a drug; no gene variant alters a PK/PD parameter. |
| popPK | Marquez_1992 | irrelevant | 2 | 5 | Only in vitro receptor binding Kd values for phorbol esters on PKC isoenzymes, not toxicokinetic parameters of phorbol disposition. |
| popPK | Matsukawa_1996 | irrelevant | 0 | 0 | Phorbol ester appears only as an inducer reagent for protein expression; no kinetic parameters for phorbol. |
| popPK | Mayoral-Andrade_2026 | irrelevant | 0 | 0 | Phorbol (as PMA) appears only as a neutrophil stimulant/reagent; no toxicokinetic parameters for phorbol are reported. |
| popPK | McMillen_1987 | irrelevant | 0 | 0 | All kinetic parameters concern cyclosporine; phorbol ester appears only as an experimental stimulant/reagent. |
| popPK | Mentlein_1998 | irrelevant | 0 | 0 | Phorbol ester appears only as a stimulant treatment in cell cultures; no toxicokinetic parameters for phorbol reported. |
| popPK | Mericko_1998 | irrelevant | 0 | 0 | Phorbol ester is only a signaling reagent for PKC translocation in vitro; no kinetic parameters for phorbol are reported. |
| popPK | Michel_1996 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as a PKC-activating experimental stimulant in vitro; no toxicokinetic parameters for phorbol are reported. |
| popPK | Miranda_2025 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as an in vitro analytical/experimental reagent to induce PS exposure on RBCs; no toxicokinetic parameters for phorbol are reported. |
| popPK | Mischiati_2008 | irrelevant | 0 | 0 | A review of PKC signaling in hematological malignancies with no toxicokinetic parameters for phorbol or any numeric data. |
| popPK | Mitrović_2022 | irrelevant | 0 | 0 | This is a medicinal-chemistry paper on cathepsin V inhibitors; phorbol does not appear as a subject substance and no toxicokinetic parameters for it are reported. |
| popPK | Moore_1991 | irrelevant | 0 | 0 | Phorbol ester appears only as an experimental inducer in cell culture; no toxicokinetic parameters for phorbol are reported. |
| popPK | Mortensen_2017 | irrelevant | 0 | 0 | Phorbol ester (PMA) is used only as a PKC-activating experimental reagent in PC12 cell signaling assays; no toxicokinetic parameters for phorbol are reported. |
| popPK | Muneta_2003 | irrelevant | 0 | 0 | Phorbol appears only as PMA, an in vitro cell-stimulation reagent; no toxicokinetic parameters of phorbol are reported. |
| popPK | Mwimbi_2000 | irrelevant | 0 | 0 | Phorbol (PMA) is used only as a PKC-modulating experimental tool; no toxicokinetic parameters (half-life, rate constants, clearance, etc.) for phorbol are reported. |
| popPK | Müller_1990 | relevant | 6 | 2 | In vitro metabolic (esterolysis) rates of phorbol esters by mouse liver microsomes are toxicokinetically relevant, but no numeric values (Vmax, Km, rates) appear in the evidence text. |
| popPK | Müller_1995 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as a cell-stimulation reagent; no toxicokinetic parameters of phorbol are reported. |
| popPK | Nakamoto_2001 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate is used only as an experimental stimulant in a cell culture assay, with no toxicokinetic parameters for phorbol. |
| popPK | Nakanaga_2007 | irrelevant | 0 | 0 | Phorbol ester (PMA) is only used as an inflammatory stimulus in an in vitro cell signaling study with no toxicokinetic parameters. |
| popPK | Nanzer_2004 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a positive-control reagent for PKC activation; no toxicokinetic parameters for phorbol are reported. |
| PGx | Nebert_1993 | not_relevant | 2 | 1 | Paper mentions phorbol ester only as an analogy to TCDD signaling; no gene variant effect on phorbol PK/PD parameters is reported. |
| popPK | Noorsaeed_2025 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate (PMA) appears only as a latency-reversing stimulus in HIV-1 latency experiments; no kinetic parameters for phorbol are reported. |
| popPK | Nouri_1988 | irrelevant | 0 | 0 | Phorbol ester (TPA) is merely an in vitro cell-activation stimulus; no toxicokinetic parameters for phorbol are reported. |
| popPK | ONeill_2020 | irrelevant | 0 | 0 | Phorbol appears only as PMA, an in vitro ROS-inducing reagent, with no toxicokinetic parameters reported. |
| popPK | Ogawara_2003 | irrelevant | 0 | 0 | PMA is only an in vitro cell activation reagent; no toxicokinetic parameters for phorbol are reported. |
| popPK | Ohno_1997 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as an in vitro neutrophil activator/reagent, with no toxicokinetic parameters for phorbol; the "clearance rate" measured is transendothelial albumin permeability, not phorbol disposition. |
| PGx | Okino_1992 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype is studied; TPA effect on Cyp1a transcription is pharmacologic, not pharmacogenomic. |
| popPK | Oliver_2019 | irrelevant | 0 | 0 | Phorbol (as PMA) is only an analytical/cell-stimulation reagent; no kinetic parameters for phorbol are reported. |
| popPK | Osada_1992 | irrelevant | 0 | 0 | Phorbol ester appears only as a molecular biology reagent (PKC activation/binding), with no toxicokinetic parameters. |
| PGx | Padberg_2020 | not_relevant | 0 | 0 | PMA is used only as a cell differentiation reagent; no gene variant effect on its PK/PD is reported. |
| popPK | Palmer_2009 | irrelevant | 0 | 0 | Phorbol (PMA) is only an in vitro cell-stimulation reagent in a Crohn's disease immunology study; no toxicokinetic parameters of phorbol disposition are reported. |
| popPK | Patarroyo_1990 | irrelevant | 0 | 0 | Phorbol ester is merely a laboratory inducer of leukocyte adhesion in vitro; no toxicokinetic parameters are reported. |
| popPK | Pierres_1992 | irrelevant | 0 | 0 | Phorbol esters appear only as a co-mitogen reagent in an immunology study of CD44/T cell activation, with no toxicokinetic parameters for phorbol. |
| popPK | Podar_2007 | irrelevant | 0 | 0 | Review of PKC inhibitors in oncology; phorbol esters only mentioned as PKC activators, no kinetic parameters. |
| PGx | Pérez-Núñez_2019 | not_relevant | 1 | 2 | PMA is used only as a cell-stimulation reagent; no PK/PD parameter of phorbol is measured, only genotype effects on cell growth and ROS. |
| popPK | Qian_1997 | irrelevant | 0 | 0 | Phorbol esters (PMA/PDBu) are used only as PKC activators/reagents, not as the toxicokinetic subject, and no disposition parameters of phorbol are reported. |
| popPK | Qiu_1995 | irrelevant | 0 | 0 | Phorbol (as PMA) appears only as an experimental reagent stimulating phagocytosis; no toxicokinetic parameters of any kind are reported. |
| PGx | Quattrochi_1998 | not_relevant | 0 | 0 | Phorbol ester is the inducing stimulus, not a drug with PK/PD parameters, and no genetic variant effect is studied. |
| PGx | Rager-Zisman_1982 | not_relevant | 0 | 0 | Paper studies macrophage oxidative metabolism and antiviral effects of PMA (a stimulant, not a drug with PK/PD pharmacogenomics); no gene variant effect on phorbol PK/PD parameters reported. |
| popPK | Roccatello_1991 | irrelevant | 0 | 0 | Phorbol myristate acetate appears only as a stimulant for chemiluminescence assays, not as the subject of any kinetic parameter. |
| popPK | Roeser_1991 | irrelevant | 2 | 3 | The subject substance is TPA (a phorbol ester), not phorbol itself; only percentage distributions of radioactivity among parent/metabolites are reported, with no standard kinetic parameters, and further detail appears to be in figures/supplementary material. |
| popPK | Romero_1999 | irrelevant | 0 | 0 | Phorbol ester (PMA) is only a signaling/induction reagent; no toxicokinetic parameters of phorbol are reported. |
| PGx | Rossner_2004 | not_relevant | 2 | 3 | No pharmacogenomic effect on a PK or PD parameter of phorbol is reported; genotype effects concern APP secretion response, not quantified phorbol PK/PD outcomes. |
| popPK | Saleem_2004 | irrelevant | 0 | 0 | Phorbol appears only as TPA tumor promoter in a chemoprevention outcome study of lupeol, with no kinetic parameters for phorbol. |
| popPK | Schmitt_2009 | irrelevant | 0 | 0 | Phorbol appears only as the PMA reagent used to induce ROS; the kinetic parameters belong to norfuraneol, not phorbol. |
| PGx | Schmitt_2009 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effects on PK or PD parameters of phorbol are reported; phorbol ester is only a experimental stimulant. |
| popPK | Schwarz_1995 | irrelevant | 0 | 0 | PMA/phorbol ester appears only as a cell-stimulation reagent; no kinetic parameters for phorbol are reported. |
| popPK | Schäfer_1991 | irrelevant | 0 | 0 | Phorbol ester (PMA) is only a co-stimulant in an immunology study; no kinetic parameters for phorbol are reported. |
| popPK | Sewell_2002 | irrelevant | 0 | 0 | Phorbol appears only as phorbol myristate acetate used to activate cells in vitro; all kinetic parameters belong to ISIS 104838, not phorbol. |
| PGx | Shih_2000 | not_relevant | 0 | 0 | In vitro gene expression study of AP-1/CYP1A2 enhancer modulation by flavonoids and TPA; no gene variant/genotype effect on phorbol PK/PD parameters. |
| popPK | Siflinger-Birnboim_1993 | irrelevant | 1 | 0 | Phorbol 12-myristate 13-acetate (PMA) is used only as an in vitro reagent to activate neutrophils; no toxicokinetic parameters of phorbol itself are reported. |
| popPK | Sohnle_1989 | irrelevant | 0 | 0 | Phorbol myristate acetate is used only as an immunosuppressive treatment; no kinetic parameters for phorbol are reported. |
| popPK | Soleas_2002 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Sun_2024 | not_relevant | 0 | 0 | Phorbol ester is only used to differentiate THP-1 cells; no gene variant effect on phorbol PK/PD is reported. |
| popPK | Tarng_2002 | irrelevant | 0 | 0 | Phorbol only appears as PMA, a laboratory stimulant used to induce ROS production in leukocytes, with no kinetic parameters for phorbol itself. |
| popPK | Thathiah_2003 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate is used only as a shedding stimulant in cell experiments; no toxicokinetic parameters for phorbol are reported, and no numeric values are present. |
| popPK | Thomson_1990 | irrelevant | 0 | 0 | Phorbol myristate appears only as a co-stimulant reagent; no toxicokinetic parameters for phorbol are reported. |
| popPK | Tian_1996 | irrelevant | 0 | 0 | TPA (a phorbol ester) is used only as a pharmacological PKC activator in insulin secretion experiments; no toxicokinetic parameters of phorbol are reported. |
| PGx | Trebbi_2019 | not_relevant | 0 | 0 | The study links SNPs to phorbol ester content in Jatropha seeds (plant biosynthesis trait), not to a pharmacokinetic or pharmacodynamic parameter of phorbol in an organism. |
| popPK | Tsai_1998 | irrelevant | 0 | 0 | Phorbol (as phorbol didecanoate) appears only as a PKC activator reagent in an in vitro receptor-mRNA study; no kinetic parameters for phorbol are reported. |
| PGx | Uchida_2002 | not_relevant | 0 | 0 | Phorbol ester (TPA) is only used as a regulatory element feature in promoter studies, not as a drug with measured PK/PD parameters affected by genotype. |
| popPK | Uhl_1993 | irrelevant | 0 | 0 | Phorbol myristate acetate is used as a leukocyte-activating pharmacologic agent; the study reports cerebral blood flow outcomes, not toxicokinetic parameters of phorbol. |
| PGx | Ukon_2005 | not_relevant | 2 | 3 | Paper concerns transcriptional regulation of DPYD by PMA/AP-1, not a gene variant's effect on phorbol's PK/PD parameters; phorbol ester is just an experimental inducer, not the drug of pharmacogenomic interest. |
| popPK | Usachev_2006 | irrelevant | 0 | 0 | Phorbol dibutyrate is used solely as a PKC-activating reagent; the kinetic parameters are Ca2+ clearance rates, not phorbol toxicokinetics. |
| PGx | Vafadari_2013 | not_relevant | 3 | 5 | Phorbol-12-myristate-13-acetate is only an in vitro stimulation reagent; the pharmacogenomic effects reported concern tacrolimus pharmacodynamics, not any PK/PD parameter of phorbol. |
| popPK | Van_2023 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as a comparator/positive control; the only numeric parameters are HIV reservoir half-life and cell-culture concentrations, with no phorbol toxicokinetics. |
| PGx | Vang_1993 | not_relevant | 5 | 3 | In vitro CYP expression modifies TPA's inhibition of intercellular communication (PD-like effect), but no PK/PD parameter estimates or fitted effect sizes for phorbol are reported. |
| popPK | Vardaka_2020 | irrelevant | 0 | 0 | Phorbol (as PMA) appears only as a cell-culture stimulant/reagent in an in vitro reporter assay; no toxicokinetic parameters for phorbol are reported. |
| popPK | Vargas_2009 | irrelevant | 0 | 0 | Phorbol ester (TPA) is used only as a cell-signaling reagent in HepG2 cells; no toxicokinetic parameters are reported. |
| popPK | Verma_2008 | irrelevant | 0 | 0 | Phorbol appears only as a differentiation reagent for THP-1 cells; all kinetic parameters belong to isoniazid and rifabutin, not phorbol. |
| popPK | Viertlboeck_2008 | irrelevant | 0 | 0 | Phorbol (myristate acetate) appears only as a cell-activation reagent, with no toxicokinetic parameters. |
| PGx | Villasana_2016 | not_relevant | 2 | 0 | Phorbol ester used as an experimental ROS stimulant, not a drug with reported PK/PD parameters altered by genotype. |
| popPK | Vollrath_2021 | irrelevant | 0 | 0 | Phorbol (PMA) appears only as an analytical/stimulation reagent in phagocytosis assays; no kinetic parameters for phorbol are reported. |
| PGx | Vriens_2005 | not_relevant | 2 | 2 | Gene variant effect is on TRPV4 channel activation by 4alpha-PDD/phorbol ester as stimulus, not on PK or PD parameters of phorbol as a drug. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | PMA is used only as an in vitro NET-inducing stimulus in mouse neutrophils; no toxicokinetic parameters (half-life, clearance, rates, partitioning) for phorbol are reported. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | Phorbol appears only as PMA used to differentiate THP-1 cells; no kinetic parameters for phorbol are reported. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | Phorbol appears only as the phorbol ester PMA used as a PKC activator reagent; no kinetic parameters for phorbol itself are reported. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | PMA (phorbol ester) is used as a PKC-activating tool compound; no pharmacogenomic effect on its PK/PD parameters is reported. |
| popPK | Ward_1995 | irrelevant | 0 | 0 | Phorbol myristate acetate is only an in vitro stimulus of the oxidative burst; no toxicokinetic parameters are reported. |
| popPK | Wargnies_2025 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate is used only as a NETosis-inducing reagent in cell experiments; no toxicokinetic parameter for phorbol is reported, so nothing to extract regardless of readability. |
| popPK | Werling_2004 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as a laboratory stimulant/reagent, not as the subject of any kinetic parameter. |
| popPK | Wesseling_2016 | irrelevant | 0 | 0 | Phorbol ester (PMA) is used only as a PKC-activating experimental reagent; no toxicokinetic parameters for phorbol are reported. |
| popPK | Wiezer_2000 | irrelevant | 0 | 0 | Phorbol myristate acetate appears only as an in vitro stimulant for the oxidative burst assay, not as a substance with any toxicokinetic parameter. |
| PGx | Williams_1998 | not_relevant | 0 | 0 | Phorbol appears only as phorbol myristate acetate used to stimulate neutrophils; no pharmacokinetic or pharmacodynamic parameter of phorbol itself is measured, and no gene variant effect on it is reported. |
| PGx | Wirasisya_2026 | not_relevant | 0 | 0 | The paper reports phytochemistry, antiproliferative activity, and predicted PK of phorbol esters, but no gene variant/genotype effects on PK/PD parameters. |
| popPK | Witting_2008 | irrelevant | 0 | 0 | PMA is used only as a stimulant/reagent for PMN viability assays; no kinetic parameters (half-life, clearance, rate constants) for phorbol itself are reported. |
| popPK | Wolf_1991 | irrelevant | 1 | 2 | Phorbol ester TPA is used only as a pharmacological PKC activator to study glucose/DAG effects on vascular clearance; no toxicokinetic parameters (half-life, clearance, Vd, rate constants) of phorbol itself are reported — the numeric values concern albumin clearance and blood flow, not phorbol disposition. |
| popPK | Won_1991 | irrelevant | 0 | 0 | Phorbol ester appears only as a treatment inducer in a gene-regulation study, with no toxicokinetic parameters for phorbol. |
| popPK | Xie_2024 | irrelevant | 0 | 0 | Phorbol appears only as phorbol 12-myristate 13-acetate, a laboratory reagent used to activate THP-1 macrophages, with no kinetic parameters for phorbol itself. |
| PGx | Yang_2020 | not_relevant | 0 | 0 | PTPN22 variant affects its own phosphorylation/stability, not a PK or PD parameter of phorbol ester as a drug. |
| popPK | Yasunari_1992 | irrelevant | 0 | 0 | Phorbol ester is a pharmacological tool (PKC activator) in an in vitro receptor study with no toxicokinetic parameters. |
| PGx | Yuan_2021 | not_relevant | 0 | 0 | Phorbol (PMA) is used only as a PKC/NF-κB pathway agonist modulating UGT1A1 expression; no pharmacogenomic effect on a PK/PD parameter of phorbol is reported. |
| PGx | Zhe_2011 | not_relevant | 2 | 3 | Phorbol ester (PMA) is used as a PKC activator modulating gene expression; no gene variant/genotype effect on phorbol PK/PD parameters reported. |
| popPK | Zhou_2018 | irrelevant | 0 | 0 | Phorbol (as PMA) appears only as an in vitro differentiation/inducing reagent for THP-1 cells; no toxicokinetic parameters for phorbol are reported. |
| PGx | Zhu_2025 | not_relevant | 2 | 1 | Phorbol (PMA) is used as a PKCα activator to study UGT1A1 regulation mechanisms; no gene variant/genotype effect on phorbol PK/PD parameters is reported. |
| popPK | Zucker-Franklin_1986 | irrelevant | 0 | 0 | Phorbol ester is a membrane-altering treatment in in vitro cell studies; no toxicokinetic parameters are reported. |
| popPK | de_1997 | irrelevant | 0 | 0 | Phorbol 12-myristate 13-acetate appears only as a cell-biology stimulant, with no kinetic parameters for phorbol itself. |
| PGx | de_2021 | not_relevant | 0 | 0 | This paper studies phorbol ester biosynthesis (casbene synthase) in Jatropha plants, not pharmacogenomic effects on PK/PD parameters of phorbol as a drug. |
| popPK | van_1987 | irrelevant | 0 | 0 | Phorbol myristate acetate appears only as an in vitro T-cell activation reagent; no toxicokinetic parameters for phorbol are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphorbol%5D&amp;body=Drug%3A%20phorbol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phorbol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
