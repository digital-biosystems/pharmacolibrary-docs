<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ammonia&quot;}]"></div>

# Ammonia

- **generic name:** Ammonia
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11118](https://go.drugbank.com/drugs/DB11118) · **PubChem:** none
- **groups:** approved, investigational

## About

**Description.** Ammonia is a naturally-occurring compound with a chemical formula NH3 and structure of trigonal pyramidal geometry. It is a colorless gas with a pungent smell, and become NH4, or ammonium ion, when in water. Although ammonia is used as a food additive in the anhydrous form and serves as a starting material in pharmaceutical and commercial products, it is caustic and hazardous when concentrated. Ammonia gas has been used in the clinical setting as a respiratory stimulant to prevent fainting. The radiolabelled form of ammonia, ammonia N 13, is intravenously administered as a radioactive diagnostic agent for Positron Emission Tomography (PET) imaging of the myocardium to evaluate myocardial perfusion. Ammonia is a natural byproduct of biological and chemical reactions, including decomposition of organic matter, including plants, animals, and animal wastes. It is present in normally present in all tissues constituting a metabolic pool, where it is mostly taken up by glutamic acid and take part in transamination and other reactions, including the synthesis of protein by the Krebs-Hanseleit cycle in the liver [L2033]. It is proposed that human adults produce about 1000 mmol of ammonia daily, most of which undergoes excretion in the urine.

**Indication.** - Indicated for use as a smelling salt to treat or prevent fainting. 
- (when radiolabelled) Indicated for diagnostic PET imaging of the myocardium under rest or pharmacologic stress conditions to evaluate myocardial perfusion in patients with suspected or existing coronary artery disease [FDA Label].

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11118">DrugBank DB11118</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ammonia | parent | 17.031 | H3N | PubChem | [222](https://pubchem.ncbi.nlm.nih.gov/compound/222) | Eloot_2021 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Chang_2020_reference](drugs/drug_ammonia/Ammonia_Chang2020_reference.md) | — | 1-compartment (no model) | 0 | Chang CY et al., Simplified quantification of 13N-ammoni…, Journal of nuclear cardiolo… (2020) | [10.1007/s12350-018-1450-1](https://doi.org/10.1007/s12350-018-1450-1) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Eloot_2021_reference](drugs/drug_ammonia/Ammonia_Eloot2021_reference.md) | — | 1-compartment (no model) | 2 | Eloot S et al., Towards an Algorithm-Based Tailored Tre…, Toxins (2021) | [10.3390/toxins13070484](https://doi.org/10.3390/toxins13070484) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">rat</span> | [Diack_2005_categorical_toxicity](drugs/drug_ammonia/pd_Diack_2005_categorical_toxicity.md) | categorical toxicity ← ammonia · categorical (graded) response model | — | Diack C et al., Pharmacokinetic-pharmacodynamic models…, Regulatory toxicology and p… (2005) | [10.1016/j.yrtph.2004.09.007](https://doi.org/10.1016/j.yrtph.2004.09.007) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Jiang_2021_algal_specific_growth_rate](drugs/drug_ammonia/pd_Jiang_2021_algal_specific_growth_rate.md) | algal specific growth rate biomarker turnover ← FA | — | Jiang R et al., The joint effect of ammonium and pH on…, Bioresource technology (2021) | [10.1016/j.biortech.2021.124690](https://doi.org/10.1016/j.biortech.2021.124690) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ammonia).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | lung | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CPS1 (substrate), GLS2 (substrate), GLUL (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 21:23 | 23:39 | 0/2/0 | 2/0/0 | 0/0/0 | 1,055,118/56,914 | einfracz / qwen3.8-27b | 24 | 4/20 | 24/0 | 0 |

## Coverage

- **PubMed hits:** 300 matched, 243 returned
- **screened:** 19  ·  **relevant:** 3
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fujii_1992.pdf` | Fujii T et al., Metabolism of 15N-ammonia in patients w…, Hepatology (Baltimore, Md.) (1992) | popPK | 10 | [10.1002/hep.1840160211](https://doi.org/10.1002/hep.1840160211) | [1639343](https://pubmed.ncbi.nlm.nih.gov/1639343) | The study uses a three-compartmental model to analyze ammonia disposition in humans, reporting urea synthesis rates and ammonia reutilization percentages, but standard quantitative PK parameters like clearance (CL) or volume of distribution (V) values are not explicitly listed in the provided evidence. |
| `Chang_2020.pdf` | Chang CY et al., Simplified quantification of 13N-ammoni…, Journal of nuclear cardiolo… (2020) | popPK | 9 | [10.1007/s12350-018-1450-1](https://doi.org/10.1007/s12350-018-1450-1) | [30324328](https://pubmed.ncbi.nlm.nih.gov/30324328) | The study reports quantitative kinetic parameters (myocardial blood flow, MFR) derived from compartmental and retention models for 13N-ammonia as a PET tracer in humans. |
| `Arora_2007.pdf` | Arora RR et al., Effects of enhanced external counterpul…, American journal of therape… (2007) | popPK | 8 | [10.1097/01.mjt.0000249890.00290.30](https://doi.org/10.1097/01.mjt.0000249890.00290.30) | [18090877](https://pubmed.ncbi.nlm.nih.gov/18090877) | The study applies a two-compartment PK model to 13N-ammonia for myocardial perfusion, but the specific quantitative parameter values (CL, V, etc.) are not present in the provided abstract text. |
| `Uesugi_1999.pdf` | Uesugi T et al., Evaluation of ammonia and lidocaine cle…, Transplantation (1999) | popPK | 8 | [10.1097/00007890-199907270-00008](https://doi.org/10.1097/00007890-199907270-00008) | [10440389](https://pubmed.ncbi.nlm.nih.gov/10440389) | The paper reports the use of a pharmacokinetic model for ammonia clearance in pig livers, but the specific numeric parameter values are not listed in the provided evidence text. |

<sub>queue written 2026-12-11 21:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aboutalebi_2011 | irrelevant | 0 | 0 | The study focuses on wastewater treatment and COD removal in microbial electrolysis cells, not on the pharmacokinetics of ammonia. |
| popPK | Akiya_2026 | irrelevant | 0 | 0 | The study uses 13N-ammonia as a PET imaging tracer to quantify myocardial blood flow, not to characterize the systemic pharmacokinetics (clearance, volume) of ammonia as a drug. |
| popPK | Alessio_2013 | irrelevant | 2 | 2 | The study uses 13N-ammonia as a PET tracer to estimate myocardial blood flow, reporting flow rates (mL/g/min) rather than population pharmacokinetic parameters (CL, V, Ka) for ammonia disposition. |
| popPK | Arora_2007 | relevant | 8 | 1 | The study applies a two-compartment PK model to 13N-ammonia for myocardial perfusion, but the specific quantitative parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Bachtsevani_2025 | irrelevant | 0 | 0 | The paper assesses pesticide toxicity on ammonia-oxidizing microorganisms in vitro, not the pharmacokinetics of ammonia as a drug. |
| popPK | Beanlands_1995 | irrelevant | 0 | 0 | The study uses ammonia as a radiotracer to measure myocardial blood flow, not as the subject drug for pharmacokinetic parameter extraction. |
| popPK | Bizzotto_2025 | irrelevant | 0 | 0 | The paper investigates the toxicity of sediments and elutriates on invertebrates, mentioning ammonia only as a potential cause of toxicity rather than as the subject of a pharmacokinetic study. |
| popPK | Blair_1991 | irrelevant | 0 | 0 | The paper studies chloride permeability in avian osteoclasts using ammonia only as an uncoupling agent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Blanch_2010 | irrelevant | 0 | 0 | The study measures ruminal ammonia-N concentrations as a fermentation product in cattle, not the pharmacokinetic disposition of exogenous ammonia dosing. |
| popPK | Bol_1993 | irrelevant | 2 | 0 | The paper uses [13N]ammonia as a PET tracer to measure myocardial blood flow (perfusion), reporting flow rates and model correlations rather than systemic pharmacokinetic parameters (CL, V, t1/2) of ammonia itself. |
| popPK | Borowicki_2010 | irrelevant | 0 | 0 | The study is an in vitro investigation of cell growth and apoptosis where ammonia is merely an analyzed fermentation metabolite, not the subject of a pharmacokinetic study. |
| popPK | Brandt_2001 | irrelevant | 0 | 0 | The study focuses on the toxic effects of a surfactant on ammonia-oxidizing bacteria and does not report pharmacokinetic parameters for the drug ammonia. |
| popPK | Brosnan_2007 | irrelevant | 0 | 0 | The study investigates the anesthetic mechanism of ammonia (receptor modulation and MAC) rather than its pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Byrne_2008 | irrelevant | 0 | 0 | The study is a toxicity assessment (EC50) of ammonia on sea urchin development, not a pharmacokinetic study of drug disposition. |
| popPK | Bán_2004 | irrelevant | 0 | 0 | The paper describes chemical engineering processes for nutrient recovery (struvite crystallization/zeolite adsorption) from urine, not the pharmacokinetics of ammonia. |
| popPK | Böttcher_1997 | irrelevant | 0 | 0 | 13N-ammonia is used as a radiotracer for myocardial blood flow imaging, not as the subject drug for pharmacokinetic characterization. |
| popPK | Calsamiglia_2008 | irrelevant | 0 | 0 | The study is an in-vitro rumen fermentation analysis measuring ammonia-N concentration as a metabolic byproduct, not a pharmacokinetic study of ammonia disposition (CL, V, t1/2). |
| popPK | Calvetti_2013 | irrelevant | 0 | 0 | The paper is a mechanistic in silico metabolic flux balance analysis of brain tissue (neurotransmitter cycling) and does not report population pharmacokinetic parameters (CL, V, etc.) for ammonia as a dosed drug. |
| popPK | Carvalho_2026 | irrelevant | 0 | 0 | The paper is a protocol for a randomized controlled trial regarding physical exercise and cognitive stimulation in older adults, containing no pharmacokinetic data for ammonia. |
| popPK | Cesar-Ribeiro_2021 | irrelevant | 0 | 0 | The study measures ammonia excretion rates in crabs and shrimp as a physiological biomarker for toxicity, not the pharmacokinetic disposition of ammonia as a drug. |
| popPK | Chan_1992 | irrelevant | 0 | 0 | Ammonia (N-13) is used as a diagnostic radiotracer to measure myocardial blood flow, not as the subject drug for PK analysis. |
| popPK | Chen_1991 | irrelevant | 1 | 0 | The study uses ammonia as a diagnostic tracer to measure hepatic blood flow, not to characterize the pharmacokinetic disposition parameters (CL, V, ka) of the ammonia molecule itself. |
| popPK | Chen_1992 | irrelevant | 2 | 0 | The study uses ammonia as a tracer for renal blood flow quantification rather than reporting its own pharmacokinetic disposition parameters (CL, V, etc.) in a standard PK model. |
| popPK | Chen_1998 | irrelevant | 1 | 0 | The study focuses on image reconstruction algorithms (GLLS) for N-13 ammonia PET and does not report quantitative population pharmacokinetic parameters (CL, V, etc.) for ammonia. |
| popPK | Chen_2000 | irrelevant | 0 | 0 | The study focuses on the immobilization of urease for urea hydrolysis in a membrane reactor, not the pharmacokinetics of ammonia in a biological system. |
| popPK | Chen_2007 | irrelevant | 0 | 0 | The paper focuses on the impact of image reconstruction algorithms on myocardial blood flow measurement in a diagnostic context, rather than reporting the systemic pharmacokinetic disposition parameters (such as clearance or volume) for ammonia itself. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The paper is about postharvest preservation of citrus fruit using an edible coating, not a pharmacokinetic study of ammonia. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is a study on the fungicidal activity of wood tar against the apple fungus Valsa mali, and does not contain any pharmacokinetic data for ammonia. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper investigates the antibacterial activity of a fungicide (benziothiazolinone) against plant pathogens, and ammonia is only mentioned in the context of a plant defense enzyme (phenylalanine ammonia lyase), not as a subject drug for PK analysis. |
| popPK | Choi_1993 | irrelevant | 1 | 0 | The study uses ammonia as a radiotracer to measure myocardial blood flow, not to characterize ammonia's own pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Choi_1999 | irrelevant | 4 | 2 | The study focuses on validating tracer kinetic methods for quantifying myocardial blood flow (a perfusion metric) rather than reporting intrinsic pharmacokinetic parameters (CL, V, ka) for ammonia as a drug. |
| popPK | Christen_2017 | irrelevant | 0 | 0 | The study investigates the toxicity and gene expression effects of quaternary ammonium disinfectants, not the pharmacokinetics of the drug ammonia. |
| popPK | Clearwater_2014 | irrelevant | 0 | 0 | The paper is an acute toxicity study on freshwater mussels exposing them to ammonia, not a pharmacokinetic study measuring drug disposition parameters. |
| popPK | Collos_2014 | irrelevant | 0 | 0 | This is a literature review on the toxicity of ammonium to microalgae and does not report pharmacokinetic parameters (CL, V, etc.) for ammonia in humans or animals. |
| popPK | Cooper_2016 | irrelevant | 0 | 0 | This is a metabolic physiology study measuring blood ammonia levels as a response to exercise, not a pharmacokinetic study reporting disposition parameters (CL, V, ka) for ammonia. |
| popPK | Corbel_2015 | irrelevant | 0 | 0 | The study investigates the ecotoxicity of microcystins on plants and soil bacteria, and mentions ammonia only in the context of soil nitrification, not as a drug subject for pharmacokinetic analysis. |
| popPK | Cordoba_1996 | irrelevant | 0 | 0 | The study analyzes ammonia clearance using a single-pass dialyzer with an ionic solution (in vitro/ex vivo) to optimize dialysis parameters, rather than measuring pharmacokinetic disposition parameters (CL, V, etc.) in a biological subject after dosing. |
| popPK | Corsi_2001 | irrelevant | 0 | 0 | The study is an environmental toxicity assessment of deicer runoff and does not contain pharmacokinetic parameters for ammonia. |
| popPK | Coskun_2014 | irrelevant | 0 | 0 | This is a study on plant physiology measuring nutrient fluxes in barley, not a pharmacokinetic study of ammonia as a drug in animals or humans. |
| popPK | Cowgill_1991 | irrelevant | 0 | 0 | This is an aquatic toxicity study (LC50/EC50) for Daphnia, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Cui_2005 | irrelevant | 0 | 0 | The study describes a microbiological biosensor for detecting inhibitors of ammonia oxidation, not the pharmacokinetics of ammonia as a drug in a biological host. |
| popPK | Czernin_1995 | irrelevant | 0 | 0 | The study focuses on myocardial blood flow measurements using 13N-ammonia as a PET radiotracer, not on the pharmacokinetic parameters (clearance, volume, half-life) of ammonia as a drug. |
| popPK | Czernin_1995_2 | irrelevant | 1 | 0 | 13N ammonia is used as a tracer for imaging myocardial blood flow, not as the subject drug for pharmacokinetic characterization of ammonia itself. |
| popPK | Dayanikli_1994 | irrelevant | 0 | 0 | Ammonia (N-13) is used as a PET tracer to measure myocardial blood flow, not as the subject drug for which pharmacokinetic parameters are being characterized. |
| popPK | DeGrado_1996 | irrelevant | 2 | 1 | The study uses ammonia as a PET tracer to measure myocardial blood flow, not to report ammonia's own disposition pharmacokinetic parameters. |
| popPK | Delistraty_2007 | irrelevant | 0 | 0 | The paper is an ecotoxicological study of river sediments and does not report pharmacokinetic parameters for ammonia. |
| popPK | Diack_2005 | irrelevant | 2 | 0 | The study uses ammonia exposure in rats only as a dataset to demonstrate a statistical PK/PD modeling framework, and no specific quantitative pharmacokinetic parameter values (CL, V, etc.) for ammonia are reported in the evidence. |
| popPK | Ding_2026 | irrelevant | 0 | 0 | The paper focuses on the biodegradation of tetracycline by a fungus and mentions ammonia nitrogen only as an inhibitory environmental factor, containing no pharmacokinetic data for ammonia. |
| popPK | Dominik_2021 | irrelevant | 0 | 0 | The study is an in-vitro comparison of device mechanisms and does not report population pharmacokinetic parameters (CL, V, ka) for ammonia in a biological subject. |
| popPK | Dubery_1994 | irrelevant | 0 | 0 | The paper describes the biochemical properties of the enzyme phenylalanine ammonia-lyase in cotton plants, not the pharmacokinetics of the drug ammonia. |
| popPK | Eduard_2001 | irrelevant | 0 | 0 | The paper is an epidemiological study on farmworker respiratory symptoms where ammonia is merely measured as an environmental exposure, not as a drug for pharmacokinetic analysis. |
| popPK | Egerton_2020 | relevant | 7 | 2 | The study reports kinetic parameters (K1, k2, k3) for [13N]ammonia in human brains, but the specific numeric values are located in supplementary tables (S4, S5) and figures not provided in the evidence. |
| popPK | El_2009 | irrelevant | 0 | 0 | The paper uses (13)N-ammonia as a diagnostic reference for myocardial perfusion imaging, not as a subject drug for systemic pharmacokinetic parameter estimation. |
| popPK | Eloh_2015 | irrelevant | 0 | 0 | The study focuses on the in vitro nematicidal activity of aryl hydrazones and uses ammonia only as a metabolite to assess toxicity mechanisms, not as a subject drug for pharmacokinetic modeling. |
| popPK | Elz_2000 | irrelevant | 0 | 0 | The paper describes the synthesis and pharmacology of histamine H1 receptor agonists, using liquid ammonia only as a reagent, and contains no pharmacokinetic data for ammonia. |
| popPK | Emadi_2026 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and metabolic rate responses of prawns to environmental ammonia exposure, not pharmacokinetic parameters (CL, V, etc.). |
| popPK | Fagni_2022 | irrelevant | 0 | 0 | The paper evaluates the anti-H. pylori, anti-inflammatory, and antioxidant activities of plant extracts, with ammonia mentioned only as a byproduct of urease activity in vitro, not as a subject of pharmacokinetic study. |
| popPK | Farley_2025 | irrelevant | 0 | 0 | The study is an ecological toxicity assessment using Hydra vulgaris where ammonia is only mentioned as a water quality parameter, not as a drug undergoing pharmacokinetic analysis. |
| popPK | Fentem_1983 | irrelevant | 0 | 0 | This is a plant physiological study using an isotope mass balance model of nitrogen assimilation in barley, not a pharmacokinetic study of ammonia disposition in an animal or human subject. |
| popPK | Ferreira_2025 | irrelevant | 0 | 0 | The paper describes the photoelectrocatalytic synthesis of ammonia (NH3) from nitrogen, which is a chemical engineering/materials science study, not a pharmacokinetic study of ammonia as a drug. |
| popPK | Ferretti_2011 | irrelevant | 0 | 0 | The paper is a toxicology study reporting LC50/EC50 values for ammonia toxicity in marine bivalve larvae, not a pharmacokinetic study of ammonia as a drug. |
| popPK | Fjällborg_2003 | irrelevant | 0 | 0 | The paper is a toxicity study of copper in sewage sludge where ammonia is only mentioned as a transient factor influencing toxicity, not as the subject of pharmacokinetic analysis. |
| popPK | Fouillet_2003 | irrelevant | 0 | 0 | The study focuses on nitrogen metabolism and protein synthesis, using ammonia only as a marker for nitrogen excretion rather than as a subject drug for PK parameter estimation. |
| popPK | Fourcroy_1980 | irrelevant | 0 | 0 | The paper describes the biochemical properties and turnover of an enzyme (phenylalanine ammonia-lyase) in radish plants, not the pharmacokinetics of the drug ammonia in an animal or human subject. |
| popPK | Frey_2008 | irrelevant | 0 | 0 | The paper is a microbiology study on bacterial populations in soil, not a pharmacokinetic study of the drug ammonia. |
| popPK | Fritz-Hansen_2008 | irrelevant | 0 | 0 | The study uses 13N-ammonia PET solely as a reference method to validate an MRI technique, and does not report pharmacokinetic parameters (clearance, volume, etc.) for the drug ammonia itself. |
| popPK | Fujii_1992 | relevant | 10 | 2 | The study uses a three-compartmental model to analyze ammonia disposition in humans, reporting urea synthesis rates and ammonia reutilization percentages, but standard quantitative PK parameters like clearance (CL) or volume of distribution (V) values are not explicitly listed in the provided evidence. |
| popPK | Fuller_1996 | irrelevant | 0 | 0 | The paper investigates the effects of toluene on soil microbial nitrogen cycling and ammonia oxidation potential, which is an environmental/microbial process study rather than a pharmacokinetic study of ammonia as a drug. |
| popPK | Gajda-Meissner_2020 | irrelevant | 0 | 0 | The study investigates the accumulation and toxicity of Copper Nanomaterials in Daphnia magna, where ammonia is only mentioned as a surface coating type, not as the subject drug for PK parameter estimation. |
| popPK | Giarratano_2007 | irrelevant | 0 | 0 | The study focuses on heavy metal toxicity in crustaceans and mentions ammonia excretion as a physiological response, but does not report pharmacokinetic parameters for ammonia as a subject drug. |
| popPK | Gibbs_1977 | irrelevant | 0 | 0 | The paper is an in-vitro enzymology study of adenylate deaminase in marine invertebrates and does not report pharmacokinetic parameters for ammonia. |
| popPK | Giri_2012 | irrelevant | 0 | 0 | The study focuses on bioartificial liver construction using rat liver cells and ammonia is listed only as a functional marker (detoxification), not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Gissi_2013 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on marine copepods where ammonia is used as a toxicant to test protocol sensitivity, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Giubbini_2018 | irrelevant | 0 | 0 | The paper uses 13N-ammonia as a diagnostic radiotracer to measure myocardial blood flow, not as a drug for PK parameter estimation (CL, V, etc.). |
| popPK | Glatting_1999 | irrelevant | 0 | 0 | The study is a simulation regarding radioactive decay correction for 13N-ammonia PET imaging and does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for ammonia as a therapeutic drug. |
| popPK | Goldson-Barnaby_2013 | irrelevant | 0 | 0 | The paper describes the purification and enzymatic kinetics of phenylalanine ammonia lyase, which is a molecular biology study, not a pharmacokinetic study of ammonia as a drug. |
| popPK | Grant_2002 | irrelevant | 0 | 0 | The paper studies the ecotoxicity of oil platform sediments to marine invertebrates and mentions ammonia only as a minor toxicant, providing no pharmacokinetic data for ammonia. |
| popPK | Gudin_2026 | irrelevant | 0 | 0 | The study investigates azelaic acid-mediated resistance in rice plants against fungal infection, involving the enzyme phenylalanine ammonia-lyase but no pharmacokinetic modeling of ammonia. |
| popPK | Gupta_1979 | irrelevant | 0 | 0 | The paper describes the enzymatic properties of L-phenylalanine ammonia-lyase in mustard, which is a biochemical study not related to the pharmacokinetics of ammonia in a biological system. |
| popPK | Guthke_2006 | irrelevant | 0 | 0 | The study is an in vitro bioreactor simulation of liver cell amino acid metabolism and does not report standard pharmacokinetic parameters (CL, V, ka) for ammonia dosing in a physiological subject. |
| popPK | Główka_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of moclobemide, and ammonia is only mentioned as a reagent for the HPLC mobile phase, not as the subject drug. |
| popPK | Ha_1996 | irrelevant | 0 | 0 | The study investigates in-vitro ligand binding to GABA receptors and does not report pharmacokinetic parameters (CL, V, etc.) for ammonia. |
| popPK | Hao_2007 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of sodium tanshinone IIA sulfonate (STS), not ammonia; ammonia is only mentioned as a component of the mobile phase. |
| popPK | He_2005 | irrelevant | 0 | 0 | The paper investigates environmental nitrogen removal in landfill leachate, not the pharmacokinetics of ammonia as a drug. |
| popPK | He_2006 | irrelevant | 0 | 0 | The paper describes an environmental engineering process for nitrogen removal from landfill leachate, not a pharmacokinetic study of the drug ammonia. |
| popPK | He_2026 | irrelevant | 0 | 0 | The study focuses on anaerobic digestion and microbial community dynamics under ammonia exposure, not on the pharmacokinetics of ammonia. |
| popPK | Hermenegildo_1996 | irrelevant | 0 | 0 | The study is a mechanistic toxicology experiment in mice investigating the role of NMDA receptors in ammonia-induced death, and it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for ammonia. |
| popPK | Hermenegildo_1998 | irrelevant | 0 | 0 | The study focuses on the neurotoxic effects of ammonia on the glutamate-NO-cGMP pathway in vitro and in vivo, rather than reporting pharmacokinetic parameters (CL, V, t1/2) for the drug ammonia. |
| popPK | Hickey_1999 | irrelevant | 0 | 0 | This is an ecological toxicity study on freshwater invertebrates, not a pharmacokinetic study, and reports no PK parameters for ammonia. |
| popPK | Hickey_2005 | relevant | 4 | 0 | The study reports quantitative myocardial perfusion parameters (flow rates) for N-13 ammonia in humans, but does not provide standard population-PK parameters (CL, Vd, Ka) or specific numeric values in the provided text. |
| popPK | Hillmann_2008 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of ammonium-induced calcium mobilization in cell lines, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Hoang_2023 | irrelevant | 0 | 0 | The paper is a microbiology/bioprocess study on L-phenylalanine production using E. coli, where ammonia is only a nutrient source, not a subject drug for PK analysis. |
| popPK | Hoke_1992 | irrelevant | 0 | 0 | The study is a toxicity identification assessment using Microtox assays and does not report pharmacokinetic parameters (CL, V, etc.) for ammonia. |
| popPK | Holben_1998 | irrelevant | 0 | 0 | The paper studies microbial community structure in nitrification processes, not pharmacokinetic parameters (CL, V, etc.) for ammonia as a drug. |
| popPK | Hong_2025 | irrelevant | 0 | 0 | This is a simulation study evaluating PET image reconstruction and parameter estimation methods (K1) for cardiac imaging, not a clinical or preclinical pharmacokinetic study reporting ammonia disposition parameters like clearance or volume of distribution. |
| popPK | Hou_2026 | irrelevant | 0 | 0 | The study investigates the antifungal effects of allicin on kiwi fruit and does not involve the pharmacokinetics of ammonia. |
| popPK | Hove_1998 | irrelevant | 2 | 0 | The study focuses on imaging quantitation errors (spillover) and flow estimation in a PET model rather than reporting standard systemic PK parameters like clearance or volume of distribution. |
| popPK | Hove_2003 | relevant | 4 | 0 | The study reports quantitative regional blood flow parameters (K1) for ammonia in human PET studies using compartmental models, but the specific numeric parameter values are described in terms of error percentages rather than explicit PK parameter tables in the provided text. |
| popPK | Hsu_2017 | irrelevant | 0 | 0 | Ammonia (13N-NH3) is used as a comparator imaging tracer for validating SPECT blood flow, not as the subject drug for pharmacokinetic parameter extraction. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The paper reports the isolation and antiviral/antifungal activities of alkaloids from *Sophora alopecuroides*, and does not contain any pharmacokinetic data for the drug ammonia. |
| popPK | Huang_2016 | irrelevant | 0 | 0 | The paper studies the toxic effects of sulfonamide antibiotics on nitrification (a wastewater treatment process), where ammonia is a process variable rather than the subject drug, and no pharmacokinetic parameters are reported. |
| popPK | Ishida_1998 | irrelevant | 0 | 0 | The paper is a review of PET imaging tracers and does not provide quantitative PK parameters for ammonia as a subject drug. |
| popPK | Jacobs_2024 | irrelevant | 0 | 0 | The study measures ammonia volatilization from soil amended with lamb urine, not the pharmacokinetics of ammonia as a drug within a biological system. |
| popPK | Jannat_2025 | irrelevant | 0 | 0 | The study monitors ambient air quality (ammonia concentration) in a dairy farm environment, not the pharmacokinetics of ammonia in biological systems. |
| popPK | Jiang_2021 | irrelevant | 0 | 0 | The study investigates the effect of ammonium on microalgal growth and removal kinetics, not the pharmacokinetics of ammonia as a drug in a biological host. |
| popPK | Jiang_2023 | irrelevant | 0 | 0 | The paper is a study on the postharvest preservation of cherry tomatoes using essential oils and contains no pharmacokinetic data for ammonia. |
| popPK | Juneau_2021 | irrelevant | 0 | 0 | The paper uses ammonia as a diagnostic PET tracer for myocardial perfusion imaging and does not report population pharmacokinetic parameters (CL, V, etc.) for ammonia itself. |
| popPK | Kalghatgi_1975 | irrelevant | 0 | 0 | The paper describes the purification and kinetic properties of a fungal enzyme (phenylalanine ammonia-lyase) and does not contain any pharmacokinetic data for the drug ammonia in a biological system. |
| popPK | Kaniadakis_2025 | irrelevant | 0 | 0 | The paper describes the recovery of ammonia from anaerobic digestion reject water using electrodialysis and membrane stripping, which is a chemical engineering/environmental process study, not a pharmacokinetic study involving biological disposition of ammonia in living subjects. |
| popPK | Kennedy_2017 | irrelevant | 0 | 0 | The study is an ecotoxicology assessment reporting toxicity endpoints (EC50/TL50) in mussels, not pharmacokinetic disposition parameters (CL, V, etc.) for ammonia. |
| popPK | Killerby_2022 | irrelevant | 0 | 0 | The paper is a meta-analysis on hay preservation using anhydrous ammonia as a preservative, not a study of ammonia pharmacokinetics in a biological host. |
| popPK | Kitani_2022 | irrelevant | 0 | 0 | This is an enzymology study on fish l-amino acid oxidase where ammonia is a reaction byproduct, not a drug subject to pharmacokinetic analysis. |
| popPK | Kitsukawa_1998 | irrelevant | 0 | 0 | The paper uses ammonia-13 as a radiotracer for myocardial blood flow imaging and compares kinetic models for blood flow estimation, rather than reporting pharmacokinetic disposition parameters (CL, V, etc.) for ammonia as a subject drug. |
| popPK | Knöspel_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and toxicity of diclofenac in an in vitro hepatocyte model, where ammonia is only mentioned as a biomarker for hepatotoxicity, not as the subject drug. |
| popPK | Kolovou_2023 | irrelevant | 0 | 0 | The paper studies the inhibition of soil ammonia-oxidizing bacteria by plant molecules, not the pharmacokinetics of the chemical compound ammonia in a biological subject. |
| popPK | Kosa_1999 | irrelevant | 0 | 0 | Ammonia is used as a PET tracer for myocardial blood flow imaging, not as the subject drug for pharmacokinetic characterization. |
| popPK | Kotzerke_2001 | irrelevant | 0 | 0 | The study validates ammonia as an imaging tracer for myocardial blood flow measurement, not for pharmacokinetic parameter estimation (CL, V) of ammonia as a therapeutic drug. |
| popPK | Krivokapich_1989 | irrelevant | 1 | 1 | Ammonia is used as a diagnostic imaging tracer (PET) to measure myocardial perfusion, not as the subject drug for pharmacokinetic characterization; no PK parameters (CL, V, t1/2) for ammonia are reported. |
| popPK | Krivokapich_1991 | irrelevant | 0 | 0 | Ammonia (N-13) is used as a tracer for myocardial perfusion imaging, not as a subject drug for which systemic population pharmacokinetic parameters (CL, V, ka) are being modeled. |
| popPK | Kuhle_1992 | irrelevant | 2 | 0 | The study uses 13N-ammonia as a diagnostic imaging tracer to measure myocardial blood flow, not to characterize the population pharmacokinetic parameters (CL, Vd, etc.) of ammonia as a drug. |
| popPK | Leavey-Roback_2016 | irrelevant | 0 | 0 | The paper analyzes factors influencing N-nitrosodimethylamine (NDMA) formation during drinking water treatment and does not report pharmacokinetic parameters for ammonia. |
| popPK | Lee_2017 | irrelevant | 0 | 0 | This is an environmental toxicity study on wastewater effluent using D. magna, not a pharmacokinetic study of ammonia. |
| popPK | Levén_2006 | irrelevant | 0 | 0 | The study focuses on phenols in anaerobic digestion and their effect on bacteria, not on the pharmacokinetics of ammonia as a drug. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The paper investigates the antibacterial efficacy and mechanism of sulfone derivatives against Xanthomonas citri subsp. citri, containing no pharmacokinetic data for ammonia. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study focuses on [11C]-butanol as a perfusion tracer, mentioning [13N]-ammonia only as a comparator; no pharmacokinetic parameters for ammonia are reported. |
| popPK | Li_2023_2 | irrelevant | 0 | 0 | The paper studies the synthesis and bioactivity of novel pyrimidine sulfonate pesticides, not the pharmacokinetics of ammonia. |
| popPK | Linden_1991 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on enzyme contamination (SOD in adenosine deaminase) and does not report pharmacokinetic parameters for ammonia, which is only mentioned as a deamination product. |
| popPK | Liu_2010 | irrelevant | 0 | 0 | The study examines soil microbiology (ammonia-oxidizing bacteria) and mercury effects, not the pharmacokinetics of ammonia in a biological subject. |
| popPK | Liu_2012 | irrelevant | 0 | 0 | The study examines the environmental toxicity of the pesticide profenofos on soil organisms (springtails and bacteria) and does not involve the pharmacokinetics of ammonia as a drug. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study investigates microbial fuel cells for biogas slurry degradation and does not report any pharmacokinetic parameters (clearance, volume, half-life) for ammonia as a drug in a biological subject. |
| popPK | Lopez_2021 | irrelevant | 0 | 0 | The paper investigates the toxicity of pharmaceuticals on nitrifying bacteria in wastewater treatment, not the pharmacokinetics of ammonia as a drug in a biological subject. |
| popPK | Lopez_2022 | irrelevant | 0 | 0 | This paper describes microbiological nitrification assays and toxicological testing of compounds on bacterial communities, not the pharmacokinetics of ammonia in an organism. |
| popPK | Lortie_2007 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of the PET tracer 82Rb, using 13N-ammonia only as a reference standard for validation, and does not report quantitative PK parameters (CL, V, etc.) for ammonia. |
| popPK | Machado_2014 | irrelevant | 0 | 0 | This is an environmental toxicity study analyzing hemodialysis effluent, where ammonia is a pollutant component rather than a drug subject to pharmacokinetic evaluation. |
| popPK | Mandelli_2024 | irrelevant | 0 | 0 | The study assesses waterborne toxicity of cigarette butt leachates to marine invertebrates, where ammonia is merely a measured contaminant component, not the subject drug for pharmacokinetic analysis. |
| popPK | Martinez-Bilbao_1988 | irrelevant | 0 | 0 | The paper reports in vitro enzymatic kinetics (Km, specific activity) for glutamate dehydrogenase in a cyanobacterium, not population pharmacokinetic parameters for ammonia. |
| popPK | Marttinen_2002 | irrelevant | 0 | 0 | The paper describes physical-chemical treatment methods (nanofiltration, air stripping, ozonation) for landfill leachates, not the pharmacokinetics of ammonia as a drug. |
| popPK | McDonald_1996 | irrelevant | 0 | 0 | The paper is an acute toxicity study of fire retardants on aquatic organisms, not a pharmacokinetic study of ammonia. |
| popPK | McDonald_2005 | irrelevant | 0 | 0 | The study focuses on the acute toxicity of ammonia to bivalve larvae (EC50/EC20) in sediment quality testing, not the pharmacokinetic parameters (CL, V, etc.) of ammonia as a drug in a host organism. |
| popPK | McDougal_1995 | irrelevant | 0 | 0 | The study reports in-vitro enzyme kinetics (Km, Vmax) for intestinal ammonium transport, not systemic pharmacokinetic parameters (CL, V, half-life) for ammonia as a drug. |
| popPK | Mehler_2017 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on the toxicity of ammonia to freshwater invertebrates, not a pharmacokinetic study. |
| popPK | Miao_2025 | irrelevant | 0 | 0 | The paper reports on the chemical synthesis of ammonia via electrolysis, not pharmacokinetics or biological disposition. |
| popPK | Mizuta_1976 | irrelevant | 0 | 0 | The paper describes the in vitro enzymatic properties of aspartase from E. coli, not the pharmacokinetics of the drug ammonia. |
| popPK | Monckton_2020 | irrelevant | 0 | 0 | The study is a behavioral preference test in turkeys regarding bedding substrates, not a pharmacokinetic study; ammonia is only mentioned as an environmental factor or reductant. |
| popPK | Monckton_2020_2 | irrelevant | 0 | 0 | The study is a behavioral analysis of broiler chicks regarding bedding preference and does not contain any pharmacokinetic data or parameters for ammonia. |
| popPK | Moraes_2017 | irrelevant | 0 | 0 | The study measures urea hydrolysis rates in dairy cattle manure to predict ammonia emissions, not the pharmacokinetics of ammonia in a biological system. |
| popPK | Murase_1993 | irrelevant | 0 | 0 | The paper describes the enzyme kinetics (catalytic activity) of aspartase in E. coli, not the pharmacokinetic disposition parameters (clearance, volume, etc.) of ammonia as a drug or metabolite in an organism. |
| popPK | Muzik_1998 | irrelevant | 0 | 0 | The study uses ammonia as a PET tracer to measure myocardial blood flow, not as a subject drug for population pharmacokinetic parameter estimation (e.g., clearance, volume of distribution). |
| popPK | Myers_2006 | irrelevant | 0 | 0 | The study is an ecotoxicology bioassay measuring toxicity (EC50) of ammonia on algae, not a pharmacokinetic study. |
| popPK | Nagamachi_1996 | irrelevant | 2 | 0 | The study assesses the reproducibility of myocardial blood flow measurements using 13N-ammonia as a PET tracer, rather than reporting population pharmacokinetic parameters (CL, V, ka) for ammonia as a subject drug. |
| popPK | Nazir_2019 | irrelevant | 0 | 0 | This study uses 13N-Ammonia as a PET radiotracer to quantify myocardial blood flow (hemodynamics), not to assess the population pharmacokinetic parameters (CL, V, ka) of ammonia as a therapeutic drug. |
| popPK | Ndunduma_2026 | irrelevant | 0 | 0 | The study is an in vitro analysis of blood cell pH and metabolic changes postmortem, not a pharmacokinetic study of ammonia administration. |
| popPK | Nekolla_2009 | irrelevant | 0 | 0 | This is a comparative PET imaging study where ammonia (13NH3) is used as a reference tracer to validate a new tracer (18F-BMS), not a pharmacokinetic study reporting disposition parameters for ammonia. |
| popPK | Nesterov_2022 | irrelevant | 0 | 0 | The study uses N-13 ammonia as a PET tracer for myocardial perfusion imaging (comparing software tools), not as a drug for pharmacokinetic parameter estimation (CL, Vd, etc.). |
| popPK | Nie_2025 | irrelevant | 0 | 0 | The study is an in vitro phytochemistry/antifungal mechanism study on fungal metabolites and is unrelated to the pharmacokinetics of ammonia as a drug. |
| popPK | Niemietz_2000 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of ammonia permeability through soybean nodule membranes, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for ammonia as a drug. |
| popPK | Nitzsche_1993 | irrelevant | 1 | 0 | The paper uses ammonia solely as a PET tracer to quantify renal blood flow, not to characterize its population pharmacokinetics (CL, V, ka, etc.). |
| popPK | Nuyts_1996 | irrelevant | 2 | 0 | The study evaluates image correction methods for ammonia PET images and reports recovery/spillover coefficients, not physiological pharmacokinetic parameters like clearance or volume. |
| popPK | Nye_2022 | irrelevant | 1 | 0 | The study uses ammonia as a radiotracer for diagnostic imaging of coronary artery disease (myocardial blood flow) rather than as a subject drug for the determination of population pharmacokinetic parameters (CL, V, ka). |
| popPK | Nørgaard_2016 | irrelevant | 0 | 0 | The study examines the toxic effects of ammonia on Daphnia magna's feeding behavior, not the pharmacokinetics of ammonia as a drug. |
| popPK | Onyeaka_2003 | irrelevant | 0 | 0 | This paper is a study on microbial fermentation engineering using aqueous ammonia for pH control, not a pharmacokinetic study of ammonia as a drug. |
| popPK | Ow_2025 | irrelevant | 0 | 0 | The paper describes the development of splice-switching oligonucleotides for a genetic disorder (citrin deficiency) and mentions "ammonia clearance" qualitatively in the context of functional rescue, but does not report quantitative pharmacokinetic parameters (CL, V, etc.) for ammonia as a subject drug. |
| popPK | Papadopoulou_2020 | irrelevant | 0 | 0 | The study investigates nitrification inhibitors in bacteria, not the pharmacokinetics of the drug ammonia in a biological host. |
| popPK | Peralta_2026 | irrelevant | 0 | 0 | The paper is a techno-economic analysis of CO2 electrolyzers for formic acid production and mentions ammonia synthesis only as an industrial application sector, containing no pharmacokinetic data. |
| popPK | Prakash_1993 | irrelevant | 1 | 1 | The study is an in vitro/in silico simulation of bacterial urea and ammonia removal, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for ammonia in an organism. |
| popPK | Prigigallo_2021 | irrelevant | 0 | 0 | This is an in vitro microbiology/ecology study regarding fungal inhibition by bacterial volatiles (including ammonia), not a pharmacokinetic study of ammonia as a drug. |
| popPK | Qi_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pegvaliase (an enzyme) in PKU patients, not ammonia as a subject drug, and contains no quantitative PK parameters for ammonia. |
| popPK | Renaud_2013 | irrelevant | 2 | 0 | The paper uses [13N]ammonia as a diagnostic radiotracer for myocardial perfusion imaging (quantifying blood flow) rather than characterizing the systemic pharmacokinetics (clearance, volume, half-life) of the drug ammonia itself. |
| popPK | Rojas-Pinzon_2024 | irrelevant | 0 | 0 | The paper investigates nitrification inhibitors in soil and does not involve the drug ammonia or its pharmacokinetics. |
| popPK | Rosen_2008 | irrelevant | 0 | 0 | The study is an ecotoxicology assessment using bioassays to measure toxicity (EC50) of ammonia to microorganisms, not a pharmacokinetic study of ammonia disposition. |
| popPK | Salerno_2020 | irrelevant | 0 | 0 | The study reports ecotoxicological endpoints (EC50/LC50) for freshwater mussels, not pharmacokinetic parameters for ammonia. |
| popPK | Sawada_1995 | irrelevant | 0 | 0 | The study uses ammonia as a diagnostic tracer for myocardial blood flow (MBF) imaging, not to characterize ammonia's own population pharmacokinetic parameters. |
| popPK | Scherf_2020 | irrelevant | 0 | 0 | The paper studies the antibacterial activity and toxicity of terpinolene, not the pharmacokinetics of ammonia. |
| popPK | Schiavo_2023 | irrelevant | 2 | 0 | The study is a QSP modeling study focused on valproic acid and its metabolic effects on ammonia, not a primary pharmacokinetic study of ammonia as the subject drug, and no specific quantitative PK parameter values for ammonia (CL, V, etc.) are present in the text. |
| popPK | Scholtens_2011 | irrelevant | 1 | 0 | The study uses [13N]ammonia as a PET perfusion tracer to measure blood flow, not to report pharmacokinetic disposition parameters (CL, V, ka) for ammonia as a drug. |
| popPK | Schrade_2023 | irrelevant | 0 | 0 | The study measures ammonia gas emissions from dairy cattle housing and does not report pharmacokinetic parameters for ammonia as a drug. |
| popPK | Schupp_2017 | irrelevant | 0 | 0 | The paper is an ecotoxicological review of methylenedianiline, and ammonia is only mentioned as a confounding factor in blackworm studies, with no pharmacokinetic parameters for ammonia as a drug reported. |
| popPK | Scott_2021 | irrelevant | 0 | 0 | The study is an in-vitro toxicity assessment (EC50) of ammonia, not a pharmacokinetic study of ammonia disposition parameters. |
| popPK | Scott_2022 | irrelevant | 0 | 0 | The study is a toxicology comparison using ammonia as one of several test chemicals to measure LC50/EC50 values, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Sekine_2020 | irrelevant | 0 | 0 | The paper discusses microalgae cultivation and ammonia toxicity in the context of wastewater treatment, not the pharmacokinetics of ammonia as a drug. |
| popPK | Shahzad_2025 | irrelevant | 0 | 0 | The paper describes an environmental bioassay using nitrifying bacteria to detect heavy metal toxicity, where ammonia is used as a nutrient substrate, not as a subject drug for pharmacokinetic analysis. |
| popPK | Shen_2013 | irrelevant | 0 | 0 | The study investigates the effect of nitrification inhibitors on ammonia-oxidizing microorganisms in a microbiological context, not the pharmacokinetics of ammonia as a drug in a biological host. |
| popPK | Simen_2017 | irrelevant | 0 | 0 | The study investigates the transcriptional response of E. coli to ammonia as a nutrient in a bioreactor, not the pharmacokinetics of ammonia as a drug. |
| popPK | Simonin_2017 | irrelevant | 0 | 0 | The paper studies the toxicity of Titanium dioxide nanoparticles on soil microbial nitrification, not the pharmacokinetics of ammonia as a drug. |
| popPK | Slomka_2012 | irrelevant | 2 | 1 | The study compares software tools for quantifying myocardial blood flow using 13N-ammonia as a perfusion tracer, rather than modeling the systemic pharmacokinetic parameters (CL, V, t1/2) of ammonia as a subject drug. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper is about silver nanoparticles for plant pathogens, where ammonia is only a component of the synthesis reagent (silver-ammonia complex), not a subject drug for pharmacokinetic analysis. |
| popPK | Spencer_2008 | irrelevant | 0 | 0 | This is a toxicology study in fish measuring histological and endocrine endpoints, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for ammonia. |
| popPK | Spires_1979 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for glucose, not ammonia; ammonia concentrations are measured only as part of the metabolic response to urea administration. |
| popPK | Stasinakis_2008 | irrelevant | 0 | 0 | The study evaluates the toxic effects of chemicals on wastewater treatment systems and ammonia removal rates, not the pharmacokinetics of ammonia as a drug. |
| popPK | Stauber_2008 | irrelevant | 0 | 0 | The paper is a toxicology/ecotoxicology study comparing bioassays using ammonia as a reference toxicant, not a pharmacokinetic study of ammonia as a drug. |
| popPK | Stefański_2020 | irrelevant | 2 | 2 | The study models ruminal N metabolism kinetics in cows, treating ammonia as a nutrient substrate rather than a pharmacokinetic subject for drug disposition parameters (CL, V, ka). |
| popPK | Stone_2022 | irrelevant | 0 | 0 | The study is an ecological toxicity assessment on copepods where ammonia is listed as a contaminant component, not a study of ammonia pharmacokinetics. |
| popPK | Su_2023 | irrelevant | 0 | 0 | The paper investigates the inhibitory effects of ammonium ions on anaerobic sludge microbiome communities, not the pharmacokinetics of ammonia as a drug. |
| popPK | Sun_1998 | irrelevant | 0 | 0 | The subject drug is [1-11C]acetate; ammonia is only used as a reference for blood flow and is not the subject of PK parameter extraction. |
| popPK | Sun_2007 | irrelevant | 0 | 0 | The paper studies nitrogen cycling in wetland ecosystems, not the pharmacokinetics of ammonia as a drug. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper investigates the antiviral activity of chemical compounds against plant viruses and mentions phenylalanine ammonia-lyase (PAL) as a defense enzyme, but it contains no pharmacokinetic data for ammonia. |
| popPK | Sun_2026_2 | irrelevant | 0 | 0 | This study focuses on environmental engineering and microbial denitrification in aquaculture waste, not the pharmacokinetics of the drug ammonia in biological subjects. |
| popPK | Sun_2026_3 | irrelevant | 0 | 0 | The paper describes the antifungal activity of a bacterial strain and its volatile organic compounds, with no pharmacokinetic study of ammonia as a drug. |
| popPK | Sun_2026_4 | irrelevant | 0 | 0 | The paper is a study on the antifungal activity of a bacterial strain in plants and mentions ammonia production as a metabolite of the bacteria, not pharmacokinetics of ammonia in a host. |
| popPK | Tan_2026 | irrelevant | 0 | 0 | The study investigates anti-plant virus alkaloids and mentions phenylalanine ammonia lyase (PAL) as a defense enzyme, but does not report pharmacokinetic parameters for the drug ammonia. |
| popPK | Tsai_1992 | irrelevant | 0 | 0 | The study measures pharmacokinetics of glycyrrhizin, not ammonia, and ammonia is only used as a mobile phase component. |
| popPK | Uesugi_1999 | relevant | 8 | 3 | The paper reports the use of a pharmacokinetic model for ammonia clearance in pig livers, but the specific numeric parameter values are not listed in the provided evidence text. |
| popPK | Urbain_1996 | irrelevant | 0 | 0 | The study is a toxicology/morphometric analysis of atmospheric ammonia exposure in pigs and does not report any pharmacokinetic parameters (clearance, volume, etc.). |
| popPK | Vallée_1998 | irrelevant | 0 | 0 | Ammonia (13N-ammonia) is used as a reference PET tracer to validate an MRI method, and no pharmacokinetic parameters (clearance, volume, etc.) for ammonia itself are reported. |
| popPK | Van_2004 | irrelevant | 0 | 0 | The paper describes electro-oxidative water treatment and reports ammonia removal rates in brine, not pharmacokinetic parameters for a living subject. |
| popPK | Vu_2026 | irrelevant | 0 | 0 | The paper measures ammonia concentration as a spoilage marker in shrimp, not as a pharmacokinetic parameter for a dosed drug. |
| popPK | Wagner_1983 | irrelevant | 1 | 2 | The study focuses on nitrate pharmacokinetics and metabolism, with ammonia appearing only as a minor metabolic product/analyte rather than the subject drug with its own quantitative PK parameters. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of brucine, and ammonia is only used as a reagent in the sample preparation process, not as the subject drug. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics of the drug l-ornithine phenylacetate (L-OPA) and its metabolites (PAA, PAGN), with ammonia serving only as a substrate in the mechanistic description of ammonia removal, not as the subject drug with reported disposition parameters. |
| popPK | Wang_2022_2 | irrelevant | 0 | 0 | The paper focuses on plant pathology and antibacterial agents, containing no pharmacokinetic data for the drug ammonia. |
| popPK | Wang_2027 | irrelevant | 0 | 0 | The paper investigates environmental hydrology and ammonia nitrogen export in river networks, not pharmacokinetics in biological subjects. |
| popPK | Ward_2002 | irrelevant | 0 | 0 | The study assesses the ecotoxicity of landfill leachates using bioassays, not the pharmacokinetics of ammonia as a drug subject. |
| popPK | Wei_2021 | irrelevant | 0 | 0 | The paper describes an electrochemical method for ammonia synthesis, not the pharmacokinetics of ammonia in a biological system. |
| popPK | Wells_2017 | irrelevant | 1 | 1 | Ammonia is used here as a PET tracer for diagnostic imaging (myocardial blood flow), not as a drug undergoing population pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | Wu_1995 | irrelevant | 0 | 0 | The study evaluates a Factor Analysis algorithm for PET image processing, not the pharmacokinetic parameters of ammonia itself. |
| popPK | Wu_1995_2 | irrelevant | 0 | 0 | The study uses ammonia solely as a radiotracer to measure myocardial blood flow, and does not report pharmacokinetic disposition parameters (CL, Vd) for ammonia itself. |
| popPK | Wutzke_1992 | irrelevant | 0 | 0 | The study measures ammonia as a metabolic end-product/excretion marker for protein turnover, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Xue_2010 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of ammonia-induced gene expression in astrocytes and does not report any quantitative pharmacokinetic parameters (clearance, volume, half-life) for ammonia. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is about plant immune inducers and antiviral activity in plants, not the pharmacokinetics of ammonia. |
| popPK | Yao_2021 | irrelevant | 0 | 0 | The paper is a materials science study on packaging films and does not report pharmacokinetic parameters for ammonia. |
| popPK | Yasuda_2026 | irrelevant | 0 | 0 | The study is a clinical cohort analysis of risk factors for hyperammonemic crisis, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for ammonia as a drug. |
| popPK | Yeamsuriyotai_2025 | irrelevant | 0 | 0 | The paper studies jasmine flower browning and nanoemulsions, not the pharmacokinetics of ammonia. |
| popPK | Yoshida_1996 | irrelevant | 0 | 0 | The paper uses nitrogen-13-ammonia as a radiotracer for PET imaging to measure myocardial perfusion in dogs, not as a pharmacological subject for PK parameter extraction (CL, V, etc.). |
| popPK | Yumoto_1983 | irrelevant | 0 | 0 | The study investigates the enzymology of aspartase in E. coli and does not report pharmacokinetic parameters for ammonia as a drug. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The paper is a toxicology study on microalgae where ammonia is only mentioned as a potential toxicant in sediments, not a pharmacokinetic study of ammonia. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study focuses on the in vitro degradation of nitrocompounds in rumen fluid, and ammonia is only measured as a metabolic endpoint (production) rather than being the subject of a pharmacokinetic analysis with disposition parameters (CL, V, ka). |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper studies the toxicity of hexavalent chromium to soil microbial processes and does not contain any pharmacokinetic data or quantitative disposition parameters for ammonia. |
| popPK | Zhu_2025 | irrelevant | 0 | 0 | This is an engineering study on ammonia recovery via electrodialysis, not a pharmacokinetic study. |
| popPK | da_2018 | irrelevant | 0 | 0 | The paper is a toxicity study measuring EC50 values for ammonia in fish using a bioluminescence assay, not a pharmacokinetic study reporting disposition parameters. |
| popPK | da_2018_2 | irrelevant | 0 | 0 | The paper describes a toxicity biosensor for water quality monitoring and does not report pharmacokinetic parameters for ammonia as a subject drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bammonia%5D&amp;body=Drug%3A%20ammonia%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ammonia%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 21:21 UTC</sub>
