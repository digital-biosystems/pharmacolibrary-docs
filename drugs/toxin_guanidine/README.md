<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Guanidine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Guanidine_Lu2022v2_reference&quot;,&quot;label&quot;:&quot;Lu_2022_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_guanidine/Guanidine_Lu2022v2_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Guanidine_Flagstad1986_reference&quot;,&quot;label&quot;:&quot;Flagstad_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_guanidine/Guanidine_Flagstad1986_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Guanidine

- **generic name:** Guanidine
- **T3DB:** [T3D4172](http://www.t3db.ca/toxins/T3D4172) · **DrugBank:** [DB00536](https://go.drugbank.com/drugs/DB00536) · **PubChem:** [CID 3520](https://pubchem.ncbi.nlm.nih.gov/compound/3520)
- **groups:** approved

## About

Guaniidine is a uremic toxin. Uremic toxins can be subdivided into three major groups based upon their chemical and physical characteristics: 1) small, water-soluble, non-protein-bound compounds, such as urea; 2) small, lipid-soluble and/or protein-bound compounds, such as the phenols and 3) larger so-called middle-molecules, such as beta2-microglobulin. Chronic exposure of uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease. …

- **Category:** Uremic Toxin, Drug, Food Toxin, Natural Toxin
- **Route of exposure:** rapidly absorbed and distributed
- **Sources and uses:** For the reduction of the symptoms of muscle weakness and easy fatigability associated with the myasthenic syndrome of Eaton-Lambert. It is not indicated for treating myasthenia gravis.
- **Mechanism of toxicity:** Uremic toxins such as guaniidine are actively transported into the kidneys via organic ion transporters (especially OAT3). Increased levels of uremic toxins can stimulate the production of reactive oxygen species. …
- **Health effects:** Chronic exposure to uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease.
- **Acute toxicity:** LD<sub>50</sub> = 475 mg/kg (oral, rat).
- **Treatment:** Kidney dialysis is usually needed to relieve the symptoms of uremic syndrome until normal kidney function can be restored.
- **Detected in:** blood, cerebrospinal fluid, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4172">T3DB T3D4172</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 113-00-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:24435">ChEBI 24435</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| guanidine | parent | 59.072 | CH5N3 | PubChem | [3520](https://pubchem.ncbi.nlm.nih.gov/compound/3520) | Eloot_2005, Flagstad_1986, Lu_2022_2 |

## Start here

> **Lu_2022_2_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> broilers, n = 132. [Run it in the simulator](drugs/toxin_guanidine/Guanidine_Lu2022v2_reference.md?tab=Simulation) · [record](drugs/toxin_guanidine/Guanidine_Lu2022v2_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="bird" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Lu_2022_2_reference](drugs/toxin_guanidine/Guanidine_Lu2022v2_reference.md) | ▶ model + simulator | retention, 1 pool | 5 (+2 cov.) | Lu Y et al., Pharmacokinetics and pharmacodynamics o…, Frontiers in veterinary sci… (2022) | [10.3389/fvets.2022.1004248](https://doi.org/10.3389/fvets.2022.1004248) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'K(12)' 822 mL/mi…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Eloot_2005_reference](drugs/toxin_guanidine/Guanidine_Eloot2005_reference.md) | held back | 1-compartment, IV | 1 | Eloot S et al., Kinetic behavior of urea is different f…, Kidney international (2005) | [10.1111/j.1523-1755.2005.00238.x](https://doi.org/10.1111/j.1523-1755.2005.00238.x) |
| <span class="pk-rf" hidden data-species="dog" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span><br><sub>blocking: a value printed only as a range — the record carries its midpoint</sub> | [Flagstad_1986_reference](drugs/toxin_guanidine/Guanidine_Flagstad1986_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Flagstad A et al., Pharmacokinetics and pharmacodynamics o…, Journal of veterinary pharm… (1986) | [10.1111/j.1365-2885.1986.tb00047.x](https://doi.org/10.1111/j.1365-2885.1986.tb00047.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span> | [Lim_2020_WST](drugs/toxin_guanidine/pd_Lim_2020_WST.md) | cell viability ← dodecylguanidine hydrochloride · inhibition effect | — | Lim YM et al., In Vitro and In Vivo Evaluation of the…, Toxics (2020) | [10.3390/toxics8030076](https://doi.org/10.3390/toxics8030076) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">in vitro</span> | [Sioofy-Khojine_2020_Cell_viability](drugs/toxin_guanidine/pd_Sioofy_Khojine_2020_Cell_viability.md) | Cell viability ← Guanidine Hydrochloride · direct sigmoid Emax (Hill) effect | — | Sioofy-Khojine AB et al., A preclinical assessment to repurpose d…, Diabetic medicine : a journ… (2020) | [10.1111/dme.14175](https://doi.org/10.1111/dme.14175) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=guanidine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A4` inhibitor, `SLC22A5` inhibitor | DrugBank actor |
| distribution | liver | `SLC22A3` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `SLC22A3` inhibitor/substrate | DrugBank actor |
| distribution | skeletal muscle | `SLC22A3` inhibitor/substrate, `SLC22A5` inhibitor | DrugBank actor |
| metabolism | liver | `ALDH2` inhibitor, `SLC22A1` inhibitor | DrugBank actor |
| excretion | kidney | `SLC22A2` inhibitor, `SLC22A4` inhibitor, `SLC22A5` inhibitor, `SLC22A8` inhibitor, `SLC47A1` substrate, `SLC47A2` unknown | DrugBank actor |
| excretion | liver | `SLC47A1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: DLG4 (unknown), DNA (unknown), GAMT (unknown), RNASE1 (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 04:06 | 39:31 | 3/0/0 | 2/0/0 | 0/0/0 | 735,248/54,557 | einfracz / qwen3.8-27b | 34 | 4/30 | 34/0 | 0 |

## Coverage

- **PubMed hits:** 240 matched, 207 returned
- **screened:** 19  ·  **relevant:** 6
- **records:** 3  ·  extracted 1  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Flagstad_1986.pdf` | Flagstad A et al., Pharmacokinetics and pharmacodynamics o…, Journal of veterinary pharm… (1986) | popPK | 10 | [10.1111/j.1365-2885.1986.tb00047.x](https://doi.org/10.1111/j.1365-2885.1986.tb00047.x) | [3761423](https://pubmed.ncbi.nlm.nih.gov/3761423) | The paper reports a specific plasma half-life of 7-8 hours for guanidine hydrochloride in dogs. |
| `Mahar_2000.pdf` | Mahar Doan KM et al., Blood-brain barrier transport studies o…, Brain research (2000) | popPK | 9 | [10.1016/s0006-8993(00)02643-3](https://doi.org/10.1016/s0006-8993(00)02643-3) | [10973602](https://pubmed.ncbi.nlm.nih.gov/10973602) | The paper reports quantitative in situ brain perfusion clearance (Cl_in) values for [14C]guanidine, providing a specific transport/uptake kinetic parameter. |
| `Eloot_2005.pdf` | Eloot S et al., Kinetic behavior of urea is different f…, Kidney international (2005) | popPK | 8 | [10.1111/j.1523-1755.2005.00238.x](https://doi.org/10.1111/j.1523-1755.2005.00238.x) | [15780113](https://pubmed.ncbi.nlm.nih.gov/15780113) | The paper reports quantitative kinetic parameters (distribution volumes V(tot), intercompartmental clearances K(12)) for guanidine in hemodialysis patients. |
| `Sirich_2025.pdf` | Sirich TL et al., Properties of uremic solutes that allow…, Peritoneal dialysis interna… (2025) | popPK | 8 | [10.1177/08968608251403883](https://doi.org/10.1177/08968608251403883) | [41411170](https://pubmed.ncbi.nlm.nih.gov/41411170) | The paper reports quantitative dialytic clearances for guanidine in humans, but the specific numeric values are described in the text without being explicitly listed in the provided evidence snippet. |
| `unknown_2018.pdf` | unknown, Nitroguanidine (NQ) (2016), Toxicology and industrial h… (2018) | popPK | 8 | [10.1177/0748233717719689](https://doi.org/10.1177/0748233717719689) | [29173115](https://pubmed.ncbi.nlm.nih.gov/29173115) | The text reports quantitative pharmacokinetic parameters (volume of distribution) and elimination pathway for 1-nitroguanidine (NQ), which is a nitro derivative of guanidine. |
| `Ohrnberger_1993.pdf` | Ohrnberger CE et al., Synergistic effects of glyburide and U-…, The Journal of pharmacology… (1993) | pd | 4 |  | [8229751](https://www.ncbi.nlm.nih.gov/pubmed/8229751) | metadata signals extractable PD data (IC50) |
| `Kim_2006.pdf` | Kim H et al., Characterization of the cytochrome P450…, Toxicology letters (2006) | pgx | 7 | [10.1016/j.toxlet.2006.06.002](https://doi.org/10.1016/j.toxlet.2006.06.002) | [16857327](https://www.ncbi.nlm.nih.gov/pubmed/16857327) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Kim_2007.pdf` | Kim H et al., Enzyme kinetic study of a new cardiopro…, Archives of pharmacal resea… (2007) | pgx | 7 | [10.1007/BF02980221](https://doi.org/10.1007/BF02980221) | [17489363](https://www.ncbi.nlm.nih.gov/pubmed/17489363) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Vickers_2001.pdf` | Vickers AE et al., In vitro metabolism of tegaserod in hum…, Drug metabolism and disposi… (2001) | pgx | 7 |  | [11560869](https://www.ncbi.nlm.nih.gov/pubmed/11560869) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Volpe_2014.pdf` | Volpe DA et al., Effect of uremic serum and uremic toxin…, Regulatory toxicology and p… (2014) | pgx | 7 | [10.1016/j.yrtph.2013.10.006](https://doi.org/10.1016/j.yrtph.2013.10.006) | [24184159](https://www.ncbi.nlm.nih.gov/pubmed/24184159) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Wang_2018.pdf` | Wang Y et al., The metabolism distribution and effect…, Ecotoxicology and environme… (2018) | pgx | 7 | [10.1016/j.ecoenv.2018.09.036](https://doi.org/10.1016/j.ecoenv.2018.09.036) | [30218971](https://www.ncbi.nlm.nih.gov/pubmed/30218971) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-08 03:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahamed_2026 | irrelevant | 0 | 0 | The paper reports the synthesis and in vitro activity of a guanidine derivative, not the toxicokinetics of guanidine itself, and contains no quantitative kinetic parameters for the parent substance. |
| popPK | Al_1998 | irrelevant | 0 | 0 | The paper reports plasma and tissue concentrations of guanidine in nephrectomized mice as a pathophysiological outcome, but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for the disposition of guanidine itself. |
| popPK | Ali_2022 | irrelevant | 0 | 0 | The paper focuses on a synthetic biaryl guanidine derivative as a drug candidate for Alzheimer's disease, not the toxicokinetics of guanidine itself. |
| popPK | Amarnath_2015 | irrelevant | 0 | 0 | The paper focuses on the chemical synthesis and scavenging activity of pyridoxamine analogues, mentioning guanidine only as a structural part of arginine, and contains no toxicokinetic parameters. |
| popPK | Anwer_2026 | irrelevant | 0 | 0 | Guanidine hydrochloride is mentioned only as a synthetic reagent for azo compounds, and the pharmacokinetic data reported are for radiolabeled azo compounds, not guanidine itself. |
| popPK | Beliakov_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for branched oligohexamethyleneguanidine hydrochloride (branched OHMG-HC), a specific derivative/oligomer, not for the simple substance guanidine. |
| popPK | Blaszczyk_2020 | irrelevant | 2 | 0 | The paper reports pharmacokinetic parameters for synthetic guanidine-containing arginase inhibitor compounds (e.g., 15aa), not for the simple chemical substance guanidine itself. |
| PGx | Blecha_2005 | not_relevant | 0 | 0 | The paper concerns protein expression and assembly, using guanidine-HCl only as a denaturant, and does not report pharmacogenomic effects on guanidine PK/PD. |
| popPK | Bombardieri_2010 | irrelevant | 0 | 0 | The paper is a review on nuclear medicine imaging agents and mentions meta-iodo-benzyl-guanidine (MIBG) only as a radiopharmaceutical for imaging neuroendocrine tumors, not as a study of guanidine toxicokinetics. |
| PGx | Bonvin_2006 | not_relevant | 0 | 0 | The paper characterizes a bacterial enzyme (prephenate dehydrogenase) and its stability/activity, with no relation to human pharmacogenomics, drug pharmacokinetics, or pharmacodynamics of guanidine. |
| popPK | Botta_2003 | irrelevant | 0 | 0 | The paper reports pharmacodynamic effects (hypotension) of guanidine derivatives, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for guanidine or its derivatives. |
| popPK | Brubaker_2020 | irrelevant | 0 | 0 | The paper uses guanidine solely as a denaturant reagent for structural studies of apolipoprotein A-I, not as the subject substance for toxicokinetic analysis. |
| popPK | Bulau_2007 | irrelevant | 0 | 0 | The paper focuses on the metabolism of methylarginines (ADMA, SDMA, NMMA) and does not report toxicokinetic parameters for guanidine itself. |
| popPK | Busch_1998 | irrelevant | 0 | 0 | The paper focuses on the functional characterization of a Na+/H+ exchanger using guanidine derivatives (HOE694/HOE642) as inhibitors, not on the toxicokinetics of guanidine itself. |
| PGx | Cattelotte_2009 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of the radioactive tracer 99mTc-MIBI, not the drug guanidine. Guanidine is only mentioned as a compound used to modulate transport. |
| popPK | Cheng_1996 | irrelevant | 0 | 0 | Guanidine is used as an extraction reagent for proteoglycans in bovine cementum, not as the subject substance for toxicokinetic study. |
| popPK | Choi_2026 | irrelevant | 0 | 0 | The study focuses on aerosol deposition physics for biocides (including PHMG phosphate, not simple guanidine) using a particulate dosimetry model, rather than reporting physiological toxicokinetic parameters (clearance, half-life, partitioning) for the substance guanidine. |
| popPK | Cochran_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of antibody-oligonucleotide conjugates (AOCs) and guanidine is mentioned only as a chemical backbone modification (phosphoryl guanidine), not as the subject substance. |
| popPK | Dalvie_2010 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of zoniporide, using guanidine only to describe the structural hydrolysis of a metabolite, and does not report kinetic parameters for guanidine itself. |
| popPK | DeLong_1988 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of pinacidil (a guanidine derivative), not guanidine itself, and guanidine is not reported as a subject substance with its own kinetic parameters. |
| popPK | Di_1996 | irrelevant | 0 | 0 | Guanidine appears solely as an extraction reagent (guanidine/HCl buffer) for protein analysis, not as the subject substance for toxicokinetic study. |
| popPK | Dziadek_1986 | irrelevant | 0 | 0 | Guanidine is mentioned only as a chemical extraction reagent (6M guanidine HCl) and is not the subject of toxicokinetic study. |
| popPK | El-Demerdash_2021 | irrelevant | 0 | 0 | The paper investigates marine polycyclic guanidine alkaloids (crambescidins) as potential antiviral agents against SARS-CoV-2 via in silico docking and ADMET prediction; it does not study the toxicokinetics of the specific substance 'guanidine' itself in vivo. |
| PGx | El-Demerdash_2021 | not_relevant | 0 | 0 | The paper is an in silico study of marine guanidine alkaloids against SARS-CoV-2 and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Fan_2004 | irrelevant | 0 | 0 | The paper discusses apolipoprotein E structure and uses guanidine hydrochloride solely as a chemical reagent for protein denaturation assays; it contains no toxicokinetic parameters for guanidine. |
| popPK | Fisher_1983 | irrelevant | 0 | 0 | The paper reports on bone sialoprotein purification and characterization in fetal calf, rat, and human bone; guanidine is mentioned only as a chemical reagent (guanidine-EDTA) used for extraction and does not refer to the toxicokinetics of the substance guanidine. |
| PGx | Franklin_2013 | not_relevant | 0 | 0 | The paper studies the kinetic activation of biliverdin-IXα reductase by urea, which is unrelated to the pharmacogenomics of guanidine. |
| popPK | GIOVANNOLI_1949 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| popPK | Ghorai_2008 | irrelevant | 0 | 0 | The paper reports on synthetic acylguanidines as drug candidates and their receptor binding, with no quantitative toxicokinetic parameters for the substance guanidine itself. |
| popPK | Gibson_1989 | irrelevant | 0 | 0 | The paper describes the use of guanidine hydrochloride as a chemical reagent for tissue solubilization, not as a substance for toxicokinetic analysis. |
| popPK | Graham_2011 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for metformin, a biguanide, but does not provide quantitative kinetic data for guanidine itself. |
| PGx | Graham_2011 | not_relevant | 3 | 2 | The paper discusses metformin (a biguanide), not guanidine, and only briefly mentions transporter polymorphisms (OCT1/MATE1) affecting clinical response without providing fitted pharmacokinetic parameter estimates for guanidine. |
| popPK | Gu_2026 | irrelevant | 0 | 0 | The paper reports on the antifungal activity of a guanidine-functionalized synthetic macromolecule (P5A-Gu) and does not contain toxicokinetic parameters for the small molecule guanidine. |
| popPK | Guagliardi_1989 | irrelevant | 0 | 0 | The paper studies the stability of an enzyme in the presence of guanidine hydrochloride as a chemical denaturant, not the toxicokinetics of guanidine in a biological system. |
| popPK | Han_2007 | irrelevant | 0 | 0 | Guanidine is used solely as an analytical reagent for derivatization, and the kinetic parameters belong to chitosan ester (PS916), not guanidine. |
| popPK | Hideshima_1976 | irrelevant | 0 | 0 | The paper studies the permeation of nucleotides (ATP, ADP, AMP) with dodecyl guanidine acting as a chemical modifier/reagent, not the toxicokinetics of guanidine itself. |
| popPK | Hirsh_2008 | irrelevant | 0 | 0 | The paper investigates a novel ENaC blocker that contains a guanidine moiety in its chemical structure, but does not study the toxicokinetics of free guanidine. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The paper is an exposure/biomonitoring study that reports urinary concentrations of pesticide metabolites but does not report quantitative toxicokinetic parameters (half-life, clearance, rate constants, etc.) for guanidine. |
| popPK | Huang_2026 | irrelevant | 1 | 1 | The paper reports urinary concentrations of imidacloprid-guanidine as a biomarker of exposure but provides no quantitative toxicokinetic parameters (half-lives, clearance rates, partition coefficients, etc.) for guanidine itself. |
| popPK | Humphrey_1995 | irrelevant | 0 | 0 | The paper studies specific guanidine-based diuretics (U-18177, U-37883A, etc.) as pharmacological agents, not the simple chemical substance 'guanidine' for toxicokinetic purposes, and no generic guanidine kinetic parameters are reported. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The study focuses on toxicodynamic endpoints (pulmonary fibrogenesis and cytotoxicity) in an in vitro model and does not report any quantitative toxicokinetic parameters (e.g., absorption, distribution, metabolism, or excretion rates) for PHMG-HCl or guanidine. |
| popPK | Ishiguro_2004 | irrelevant | 0 | 0 | The paper investigates the transport of epinastine and mepyramine, and guanidine is used only as a negative control/inhibitor with no kinetic parameters reported for it. |
| popPK | Ivanov_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for polyhexamethylene guanidine derivative (ss-PHMGd), not the specific substance guanidine. |
| popPK | Jang_2026 | irrelevant | 2 | 0 | The paper focuses on polyhexamethylene guanidine (PHMG), not guanidine, and no specific numeric kinetic parameters are provided in the text. |
| popPK | Jukič_2021 | irrelevant | 0 | 0 | The paper is a computational drug design study where 'guanidine' refers to a chemical structural linker in synthesized inhibitor molecules, not the toxicokinetics of the substance guanidine itself. |
| popPK | Jung_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for prodrugs of guanidino oseltamivir (an antiviral drug), not for the simple chemical substance guanidine itself. |
| popPK | Kaiser_1988 | irrelevant | 0 | 0 | The paper describes an analytical method for guanadrel (a different substance) and does not report quantitative toxicokinetic parameters for guanidine. |
| PGx | Kang_2022 | not_relevant | 0 | 0 | The paper discusses a drug delivery system and mentions "guanidine" as a structural component of the nanoparticle core for antibacterial activity, not as a drug for which pharmacogenomic effects are being studied. |
| popPK | Katoh-Semba_1997 | irrelevant | 0 | 0 | The paper investigates brain-derived neurotrophic factor (BDNF) levels, and guanidine is mentioned only as an analytical reagent used for tissue solubilization, not as the subject of toxicokinetic study. |
| popPK | Kawanobe_2026 | irrelevant | 0 | 0 | The paper describes guanidine as a chemical linkage in a modified oligonucleotide (GuNA) rather than as the subject toxicant, and reports no toxicokinetic parameters for free guanidine. |
| PGx | Kim_2005 | not_relevant | 0 | 0 | The paper describes the in vitro metabolism of a specific analog (KR-33028) and contains no data on gene variants affecting pharmacokinetics or pharmacodynamics. |
| PGx | Kim_2006 | not_relevant | 0 | 0 | The paper describes in vitro metabolism of a specific compound (KR-32570) and does not report a pharmacogenomic effect on guanidine PK/PD. |
| PGx | Kim_2006_2 | not_relevant | 0 | 0 | The paper characterizes the metabolic pathway of the drug KR-33028 but does not report any pharmacogenomic effect (change in PK/PD based on genotype/phenotype). |
| PGx | Kim_2007 | not_relevant | 0 | 0 | The study describes in vitro enzyme kinetics for a novel drug (KR-32570) and its metabolites, but it does not report any pharmacogenomic effect (i.e., a change in PK/PD parameter due to a gene variant/genotype/phenotype) on guanidine or any other drug. |
| popPK | Kim_2024_2 | irrelevant | 0 | 0 | The paper focuses on risk assessment of PHMG-p and CMIT/MIT using transcriptomics and does not report quantitative toxicokinetic parameters for guanidine. |
| popPK | Kleinmaier_2010 | irrelevant | 0 | 0 | The paper investigates the conformational preferences of acylguanidines in solution via NMR and does not report any toxicokinetic parameters for guanidine. |
| popPK | Kling_2003 | irrelevant | 0 | 0 | The paper focuses on the design and synthesis of integrin antagonists where guanidine is used as a structural mimetic or fragment, not as the subject substance for toxicokinetic profiling. |
| popPK | Kong_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for colistin, with guanidine (IBG) acting solely as an adjuvant to restore colistin efficacy, rather than as the subject substance. |
| popPK | Kumakura_2021 | irrelevant | 0 | 0 | The paper reports kinetic parameters for 123I-meta-iodobenzyl-guanidine (123I-MIBG), a radiotracer, not guanidine itself. |
| popPK | Lam_2003 | irrelevant | 0 | 0 | The paper studies pharmacokinetics of novel factor Xa inhibitor compounds (SQ311 etc.) where guanidine is mentioned only as a structural feature or design starting point, not as the subject substance for which kinetic parameters are reported. |
| popPK | Latli_2013 | irrelevant | 0 | 0 | The paper describes the synthesis of a labeled NHE-1 inhibitor (a guanidine derivative) but does not report any toxicokinetic parameters for guanidine itself. |
| PGx | Lee_2025 | not_relevant | 0 | 0 | The paper investigates the toxicological and carcinogenic effects of PHMG-p on bronchial epithelial cells, not pharmacogenomics or PK/PD parameters of guanidine. |
| popPK | Li_2013 | irrelevant | 0 | 0 | Guanidine is used solely as a chemical reagent (guanidine hydrochloride) for post-column derivatization in the analysis of PSS; no toxicokinetic parameters are reported for guanidine itself. |
| popPK | Lin_2005 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Ophiopogon japonicus polysaccharide (FOJ-5), using guanidine solely as a chemical reagent for fluorescence derivatization, not as the subject of study. |
| popPK | Lin_2009 | irrelevant | 0 | 0 | The paper describes protein-protein interactions and structural analysis, using guanidine hydrochloride only as a chemical reagent for denaturation assays. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper investigates the antibacterial efficacy of poly(hexamethylene guanidine) against bacteria, not the toxicokinetics of the guanidine substance itself in an organism. |
| popPK | Lory_2009 | irrelevant | 0 | 0 | The paper studies c-di-GMP (a bacterial second messenger) in Pseudomonas aeruginosa, not the toxicokinetics of the chemical substance guanidine in mammals or humans. |
| popPK | Lu_2022 | irrelevant | 0 | 0 | The subject substance is isopropoxy benzene guanidine (IBG), a specific antibacterial analogue, not the parent compound guanidine. |
| popPK | Luthra_2021 | irrelevant | 0 | 0 | The paper is a review of carbazole-based anticancer agents where guanidine is mentioned only as a pharmacophore moiety, with no toxicokinetic parameters for guanidine itself. |
| popPK | Maiti_2007 | irrelevant | 0 | 0 | The paper describes the synthesis and delivery of synthetic molecular transporters containing guanidine groups, rather than the toxicokinetics of the free guanidine substance. |
| popPK | Marescau_1997 | irrelevant | 0 | 0 | The paper is a clinical study measuring steady-state concentrations and qualitative clearance trends in patients with renal insufficiency, but it does not report quantitative kinetic rate constants, half-lives, or volumes of distribution for guanidine. |
| PGx | Matoh_2003 | not_relevant | 0 | 0 | The study investigates the toxicity of MPP+ (a chemical analog), not the pharmacokinetics or pharmacodynamics of the drug guanidine itself. |
| popPK | Mayer_1990 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for plasminogen activator inhibitor-1 (PAI-1), using guanidine HCl only as a chemical reagent to activate the protein, not as the subject substance. |
| popPK | McBurney_1987 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for pinacidil (a guanidine derivative), not for guanidine itself, which is merely part of the drug's chemical name. |
| popPK | Meng_2025 | irrelevant | 0 | 0 | The paper discusses guanidine as a chemical group within a peptide ligand affecting complement activation in liposome nanomedicine, not as the subject substance for toxicokinetic parameter extraction. |
| popPK | Merino_2000 | irrelevant | 0 | 0 | The paper investigates Na+:K+:ATPase expression in rats, and guanidine is mentioned only as a reagent in the RNA extraction method (guanidine/cesium chloride), not as the subject of toxicokinetic analysis. |
| PGx | Miglani_1981 | not_relevant | 0 | 0 | The paper uses guanidine as a denaturant to probe enzyme stability in Drosophila ADH variants, not as a therapeutic drug for which pharmacokinetic or pharmacodynamic parameters are being measured. |
| popPK | Miners_2017 | irrelevant | 0 | 0 | The paper studies Alzheimer's disease pathology where guanidine-HCl is used solely as a chemical reagent for tissue extraction, not as the subject substance for toxicokinetic analysis. |
| PGx | Mizuguchi_2014 | not_relevant | 0 | 0 | The paper investigates structural biology of apolipoprotein E variants using guanidine hydrochloride as a denaturant, not the pharmacokinetics or pharmacodynamics of guanidine as a drug. |
| popPK | Moreno_1998 | irrelevant | 0 | 0 | Guanidine is mentioned only as a reagent in the "guanidine/cesium chloride method" for RNA extraction, not as the subject of toxicokinetic study. |
| PGx | Morgado_2021 | not_relevant | 0 | 0 | The paper focuses on bacterial genetics and rifampicin resistance, not human pharmacogenomics or the pharmacokinetics/dynamics of guanidine. |
| popPK | Nagamachi_1996 | irrelevant | 0 | 0 | The paper studies 123I-MIBG (meta-iodobenzyl guanidine), which is a distinct chemical compound from guanidine, and uses it as a diagnostic imaging agent rather than modeling guanidine toxicokinetics. |
| popPK | Nagase_1983 | irrelevant | 0 | 0 | The paper describes a proteinase inhibitor (ovostatin) from chicken egg white, and guanidine hydrochloride is used only as a chemical reagent for centrifugation, not as the subject of toxicokinetic study. |
| popPK | Park_2010 | irrelevant | 0 | 0 | Guanidine (as guanidine hydrochloride) is used only as a chemical denaturant for protein stability assays, not as the subject substance for toxicokinetic parameter extraction. |
| popPK | Park_2016 | irrelevant | 0 | 0 | The paper is a policy and toxicological perspective review that explicitly states toxicokinetic studies for PHMG have not yet been conducted and no kinetic parameters are reported. |
| popPK | Park_2018 | irrelevant | 0 | 0 | The paper investigates the mechanism of lung fibrosis (apoptosis and efferocytosis) in cell lines exposed to Polyhexamethylene guanidine (PHMG), which is a different chemical substance than the simple molecule guanidine, and contains no kinetic parameters. |
| popPK | Passananti_1992 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pyrazinoyl-guanidine (PZG) and its analogs, not for guanidine itself. |
| popPK | Picher_2000 | irrelevant | 0 | 0 | The paper reports kinetic parameters for an enzyme metabolizing dinucleotides, where guanidine triphosphate appears only as an inhibitor or reagent, not as the subject substance for toxicokinetic analysis. |
| popPK | Poole_1996 | irrelevant | 0 | 0 | The paper measures cartilage proteoglycan content where guanidine is used only as a chemical extraction reagent, reporting no kinetic parameters for guanidine itself. |
| popPK | Pu_2025 | irrelevant | 0 | 0 | The paper uses guanidine-rich lipids as structural components of a drug delivery system for Alzheimer's disease treatment and reports no toxicokinetic parameters for guanidine itself. |
| popPK | Qiu_2005 | irrelevant | 0 | 0 | The paper describes an analytical HPLC method for detecting guanidine in biopharmaceutical matrices and does not report any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| PGx | Reddick_2025 | not_relevant | 0 | 0 | The paper investigates the structural biology of apolipoprotein E using guanidine as a denaturant, not as a therapeutic drug subject to pharmacogenomics. |
| popPK | Riou_2000 | irrelevant | 0 | 0 | Guanidine is used solely as a chemical reagent (1 M guanidine denaturation) for the ELISA assay to measure antibody avidity, not as the subject substance for toxicokinetic evaluation. |
| popPK | Rodrigues_2026 | irrelevant | 5 | 9 | The paper reports quantitative PK parameters for a specific guanidine derivative (LQOF-G2), not the parent substance guanidine, and the evidence does not specify if parameters are for guanidine itself. |
| popPK | Sakata_2023 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of novel antimalarial drugs (cyclic guanidine derivatives) and does not report toxicokinetic parameters for the substance guanidine itself. |
| popPK | Schade_2015 | irrelevant | 0 | 0 | The paper focuses on zanamivir prodrugs where guanidine is a structural moiety or metabolite of the prodrug, not the subject substance for which independent toxicokinetic parameters are reported. |
| popPK | Schittny_1995 | irrelevant | 0 | 0 | The paper uses guanidine as an extraction reagent for proteoglycans and does not study guanidine as a subject of toxicokinetics. |
| popPK | Schophuizen_2013 | irrelevant | 0 | 0 | The paper reports in vitro transporter inhibition kinetics (IC50/Ki) for uptake of a surrogate substrate (ASP+), not systemic toxicokinetic parameters (half-life, clearance, distribution) for guanidine. |
| PGx | Schulz-Jander_2002 | not_relevant | 0 | 0 | The paper studies the metabolism of the pesticide imidacloprid, where guanidine is identified as a minor metabolite, not a drug subject to pharmacogenomic PK/PD analysis. |
| popPK | Schömig_2006 | irrelevant | 2 | 0 | The paper is a review that mentions guanidine only as a substrate with markedly different transport efficiencies, without providing specific quantitative kinetic parameters (like Km, Vmax, or clearance values) for guanidine itself. |
| popPK | Sechi_1992 | irrelevant | 0 | 0 | The paper concerns angiotensin II receptor binding in rat heart, and guanidine appears only in the context of "guanidine nucleotide regulatory proteins" (G proteins), not as a subject substance for toxicokinetic parameter extraction. |
| popPK | Shanu_2013 | irrelevant | 0 | 0 | Guanidine appears only as "cyclic guanosine monophosphate (cGMP)", a different compound, used as a marker for nitric oxide bioavailability in a selenium study. |
| PGx | Shi_2009 | not_relevant | 0 | 0 | The paper describes the chemical synthesis and structure-activity relationship of FXa inhibitors, not the pharmacogenomic impact of genetic variants on their PK/PD. |
| PGx | Shibata_1983 | not_relevant | 0 | 0 | The paper studies solid-state polymorphism of cimetidine, not a pharmacogenomic effect of a gene variant on the PK/PD of guanidine. |
| PGx | Shibuya_2021 | not_relevant | 0 | 0 | The paper investigates protein folding stability using guanidine as a denaturant, not the pharmacokinetics or pharmacodynamics of guanidine as a therapeutic drug. |
| popPK | Shim_2018 | irrelevant | 1 | 7 | The subject substance is polyhexamethylene guanidine (PHMG), not free guanidine, so the kinetic parameters do not apply to the target substance. |
| popPK | Shishiba_1986 | irrelevant | 0 | 0 | Guanidine HCl is used solely as a chemical reagent for tissue extraction, not as the subject substance for toxicokinetic analysis. |
| PGx | Sinn_2022 | not_relevant | 0 | 0 | The paper investigates the enzymatic function of the AGMAT gene variants (R105 vs G105) on the hydrolysis of guanidino acids, not the pharmacokinetic or pharmacodynamic effects of a drug named guanidine. |
| popPK | Sirich_2025 | relevant | 8 | 1 | The paper reports quantitative dialytic clearances for guanidine in humans, but the specific numeric values are described in the text without being explicitly listed in the provided evidence snippet. |
| popPK | Sisodiya_2012 | irrelevant | 0 | 0 | The paper uses guanidine HCl as a chemical additive to disrupt protein interactions in chromatography and reports no toxicokinetic parameters for guanidine. |
| PGx | Slemmon_2012 | not_relevant | 0 | 0 | The paper does not report a pharmacogenomic effect on PK/PD for guanidine; guanidine is a reagent, and APOE genotype is related to AD biomarkers, not drug response. |
| popPK | Smith_2007 | irrelevant | 0 | 0 | The paper discusses the redox chemistry of amyloid beta and mentions 8-HO-guanidine only as a general biomarker of protein oxidation in Alzheimer's disease, without providing any toxicokinetic parameters for guanidine itself. |
| popPK | Somlyai_2017 | irrelevant | 0 | 0 | The paper discusses Gleevec (imatinib), a guanidine-derivative drug, for structural homology, but does not report toxicokinetic parameters for the substance guanidine itself. |
| popPK | Song_2020 | irrelevant | 0 | 0 | The paper measures concentrations of neonicotinoid metabolites (including a guanidine derivative) in human urine for biomonitoring but does not report kinetic parameters (half-life, clearance, etc.) for the substance itself. |
| popPK | Stuhlmiller_1978 | irrelevant | 0 | 0 | The paper discusses melanoma tumor-associated antigens and uses guanidine hydrochloride solely as a denaturing reagent, providing no toxicokinetic parameters for guanidine. |
| popPK | Su_2004 | irrelevant | 0 | 0 | Guanidine is used solely as a chemical reagent (guanidine-HCl) for protein solubilization in an immunology study, with no kinetic parameters reported. |
| popPK | Sulatsky_2020 | irrelevant | 0 | 0 | The paper focuses on the denaturant effects on amyloid fibrils and does not contain any toxicokinetic data for guanidine. |
| PGx | Szende_2001 | not_relevant | 0 | 0 | The paper discusses arginine and its derivatives in cancer biology and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of guanidine. |
| PGx | Tajima_2014 | not_relevant | 0 | 0 | The study investigates drug-transporter interactions of guanidine alkaloids in cell lines, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Takada_2020 | irrelevant | 0 | 0 | The paper examines the integrity of plasmid DNA after treatment with guanidine hydrochloride and guanidine thiocyanate as chemical reagents for prion inactivation, reporting no toxicokinetic parameters for guanidine. |
| popPK | Talebi_2023 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of meta-iodobenzylguanidine (mIBG), not guanidine, and guanidine is mentioned only as part of the internal standard name. |
| popPK | Tamai_1998 | irrelevant | 0 | 0 | The paper focuses on the molecular characterization of the human carnitine transporter OCTN2, and guanidine is mentioned only as a non-substrate for this transporter, with no kinetic parameters reported for guanidine disposition. |
| PGx | Teresa_2006 | not_relevant | 1 | 0 | The paper discusses genetic variants of FMO3 affecting the metabolism of trimethylamine, not the pharmacokinetics or pharmacodynamics of the drug guanidine. |
| PGx | Ul-Haq_2007 | not_relevant | 0 | 0 | The paper reports on the effect of a chemical mutagen (NG) on bacterial enzyme production and kinetics, not a pharmacogenomic effect on a PK/PD parameter in a host. |
| popPK | Urakami_2002 | irrelevant | 2 | 1 | The paper reports Km for TEA in hOCT2-A-transfected cells, but for guanidine it only qualitatively states uptake was "increased markedly" by hOCT2 (not the studied variant) without providing quantitative kinetic parameters for guanidine itself. |
| PGx | Urakami_2002 | not_relevant | 2 | 0 | The paper characterizes a transporter splice variant and its substrate affinity but does not report in vivo pharmacokinetic or pharmacodynamic changes in humans due to genetic polymorphisms. |
| popPK | Vega_1991 | irrelevant | 0 | 0 | Guanidine is used only as a chemical reagent (guanidine hydrochloride) for the isolation of apolipoprotein A-I, not as the subject of toxicokinetic study. |
| popPK | Verbeken_2015 | irrelevant | 0 | 0 | The study investigates the kinetic parameters of N-methyl-guanidine analogs of enkephalins (peptides), not guanidine itself. |
| PGx | Vickers_2001 | not_relevant | 0 | 0 | The paper discusses the metabolism of tegaserod, not guanidine, and does not report any pharmacogenomic effects on PK/PD parameters. |
| popPK | Vivien_2016 | irrelevant | 0 | 0 | The paper is about DNA barcoding and fixation methods for aquatic oligochaetes, and guanidine appears only as part of a DNA extraction reagent (guanidine thiocyanate), not as a toxicokinetic subject. |
| PGx | Volpe_2014 | not_relevant | 0 | 0 | The paper investigates the effect of uremic toxins on CYP enzymes, but does not report a pharmacogenomic effect (gene variant impact) on the PK/PD of guanidine. |
| popPK | Walther_1990 | irrelevant | 0 | 0 | The paper discusses the synthesis and receptor binding of epinastine (a guanidine derivative), not the toxicokinetic parameters of the simple molecule guanidine. |
| PGx | Wang_2018 | not_relevant | 0 | 0 | The paper studies imidacloprid in lizards, not guanidine in humans, and does not report pharmacogenomic effects. |
| popPK | Wang_2019 | irrelevant | 1 | 0 | The paper is a review focused on metformin toxicity, and guanidine is only mentioned as a historical precursor/active component without providing any quantitative kinetic parameters for guanidine itself. |
| popPK | Weers_1999 | irrelevant | 0 | 0 | The paper is a biophysical study of a protein (apoliipophorin III) and uses guanidine hydrochloride as a denaturant reagent, providing no toxicokinetic data for guanidine itself. |
| popPK | Wieland_1984 | irrelevant | 0 | 0 | The paper studies radiolabeled aralkylguanidines (like m-IBG) as imaging agents, not guanidine itself, and provides no kinetic parameters for the target substance. |
| popPK | Wilkinson_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of BIT225 (an acyl-guanidine derivative), not guanidine itself, which is not the subject substance. |
| popPK | Williams_2002 | irrelevant | 0 | 0 | The paper describes an analytical method for PNU-83757 (a specific guanidine derivative) and does not report toxicokinetic parameters for guanidine itself. |
| popPK | Wätjen_1986 | irrelevant | 0 | 0 | The paper describes the synthesis and cytostatic properties of daunorubicin derivatives containing a guanidine bridge, where guanidine is a chemical structural feature rather than the subject substance for toxicokinetic analysis. |
| popPK | Xu_2023 | irrelevant | 0 | 0 | The paper focuses on computational screening of PDE5 inhibitors (e.g., tadalafil) and does not report kinetic parameters for guanidine as a subject substance; guanidine is only mentioned as part of the chemical name cGMP. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper describes a nanomaterial for bacterial detection where guanidine is a structural component of the sensor, not a toxicological subject with kinetic parameters. |
| popPK | Yuan_1996 | irrelevant | 0 | 0 | Guanidine is only used as a reagent in the RNA extraction method (Guanidine isothiocyanate), not as the subject of toxicokinetic study. |
| popPK | Yuan_1997 | irrelevant | 0 | 0 | The paper studies TGF-beta 1 expression in bovine tissue, using guanidine isothiocyanate only as a reagent for RNA extraction, and contains no toxicokinetic parameters for guanidine. |
| popPK | Zhang_2003 | irrelevant | 0 | 0 | The paper studies the kinetics of apolipoprotein A-I in rabbits, and guanidine appears only as a reagent (guanidine HCl) for protein purification, not as the subject substance. |
| popPK | Zhang_2007 | irrelevant | 0 | 0 | The paper focuses on the structural biology of apolipoprotein E and uses guanidine hydrochloride only as a chemical denaturant, not as the subject substance for toxicokinetic analysis. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of a targeted liposome vehicle, not guanidine as a subject substance for toxicokinetic parameter extraction. |
| popPK | Zheng_2022 | irrelevant | 0 | 0 | The paper is a review summarizing epidemiological and experimental evidence on the association between uremic toxins and Alzheimer's disease, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, Vd) for guanidine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bguanidine%5D&amp;body=Drug%3A%20guanidine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_guanidine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 03:59 UTC</sub>
