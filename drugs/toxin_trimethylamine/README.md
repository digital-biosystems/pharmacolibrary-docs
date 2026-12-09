<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Trimethylamine&quot;}]"></div>

# Trimethylamine

- **generic name:** Trimethylamine
- **T3DB:** [T3D4163](http://www.t3db.ca/toxins/T3D4163) · **PubChem:** [CID 1146](https://pubchem.ncbi.nlm.nih.gov/compound/1146)

## About

Trimethylamine is a uremic toxin. Uremic toxins can be subdivided into three major groups based upon their chemical and physical characteristics: 1) small, water-soluble, non-protein-bound compounds, such as urea; 2) small, lipid-soluble and/or protein-bound compounds, such as the phenols and 3) larger so-called middle-molecules, such as beta2-microglobulin. Chronic exposure of uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease. …

- **Category:** Uremic Toxin, Food Toxin, Natural Toxin
- **Route of exposure:** endogenous, Ingestion, Dermal (contact)
- **Sources and uses:** Naturally produced by the body (endogenous).
- **Mechanism of toxicity:** Uremic toxins such as trimethylamine are actively transported into the kidneys via organic ion transporters (especially OAT3). Increased levels of uremic toxins can stimulate the production of reactive oxygen species. …
- **Health effects:** Chronic exposure to uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease.
- **Treatment:** Kidney dialysis is usually needed to relieve the symptoms of uremic syndrome until normal kidney function can be restored.
- **Detected in:** blood, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4163">T3DB T3D4163</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 75-50-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:18139">ChEBI 18139</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Trimethylamine | parent | 59.112 | C3H9N | PubChem | [1146](https://pubchem.ncbi.nlm.nih.gov/compound/1146) | Shimizu_2017, Shimizu_2018 |
| Trimethylamine N-oxide | metabolite | 75.111 | C3H9NO | PubChem | [1145](https://pubchem.ncbi.nlm.nih.gov/compound/1145) | Shimizu_2017, Shimizu_2018 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Shimizu_2017_human](drugs/toxin_trimethylamine/Trimethylamine_Shimizu2017_human.md) | — | parent + metabolite (no model) | 0 (+5 cov.) | Shimizu M et al., Human plasma and urinary metabolic prof…, The Journal of toxicologica… (2017) | [10.2131/jts.42.485](https://doi.org/10.2131/jts.42.485) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ rat](drugs/toxin_trimethylamine/Trimethylamine_Shimizu2017_rat.md) | — | parent + metabolite (no model) | 0 (+3 cov.) |  |  |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">mouse</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Shimizu_2018_human](drugs/toxin_trimethylamine/Trimethylamine_Shimizu2018_human.md) | — | general linear (no model) | 2 (+8 cov.) | Shimizu M et al., Human plasma concentrations of trimethy…, The Journal of toxicologica… (2018) | [10.2131/jts.43.387](https://doi.org/10.2131/jts.43.387) |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">mouse</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ humanized_liver_mice](drugs/toxin_trimethylamine/Trimethylamine_Shimizu2018_humanized_liver_mice.md) | — | general linear (no model) | 2 (+8 cov.) |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Farhangi_2020_mortality](drugs/toxin_trimethylamine/pd_Farhangi_2020_mortality.md) | all-cause mortality ← TMAO · time-to-event model | — | Farhangi MA, Gut microbiota-dependent trimethylamine…, Nutrition (Burbank, Los Ang… (2020) | [10.1016/j.nut.2020.110856](https://doi.org/10.1016/j.nut.2020.110856) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yao_2020_MACE](drugs/toxin_trimethylamine/pd_Yao_2020_MACE.md) | major adverse cardiovascular events ← Trimethylamine-N-oxide · time-to-event model | — | Yao ME et al., Trimethylamine-N-oxide has prognostic v…, BMC cardiovascular disorders (2020) | [10.1186/s12872-019-01310-5](https://doi.org/10.1186/s12872-019-01310-5) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zhang_2026_stroke](drugs/toxin_trimethylamine/pd_Zhang_2026_stroke.md) | stroke risk ← Trimethylamine N-oxide · direct linear effect | — | Zhang J et al., Dose-response meta-analysis of plasma T…, Frontiers in neurology (2026) | [10.3389/fneur.2026.1749522](https://doi.org/10.3389/fneur.2026.1749522) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.95).">human + animal</span> | **ABCG2** | `Q88` · AUC | transport | [Teft_2017](drugs/toxin_trimethylamine/pgx_Teft_2017_ABCG2_Q88.md) | Teft WA et al., Identification and Characterization of…, Molecular pharmaceutics (2017) | [10.1021/acs.molpharmaceut.6b00937](https://doi.org/10.1021/acs.molpharmaceut.6b00937) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=trimethylamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCG2` transport | PGx paper |
| distribution | blood-brain barrier | `ABCG2` transport | PGx paper |
| distribution | mammary gland | `ABCG2` transport | PGx paper |
| distribution | testis | `ABCG2` transport | PGx paper |
| excretion | liver | `ABCG2` transport | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 21:13 | 48:11 | 0/4/0 | 3/0/0 | 0/0/1 | 801,329/50,922 | einfracz / qwen3.8-27b | 66 | 8/50 | 66/0 | 0 |

## Coverage

- **PubMed hits:** 342 matched, 177 returned
- **screened:** 5  ·  **relevant:** 5
- **records:** 4  ·  extracted 0  ·  needs review 0  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Nnane_2001.pdf` | Nnane IP et al., Pharmacokinetics of trimethylamine in r…, Xenobiotica; the fate of fo… (2001) | popPK | 10 | [10.1080/00498250110065586](https://doi.org/10.1080/00498250110065586) | [11695853](https://pubmed.ncbi.nlm.nih.gov/11695853) | The paper reports quantitative pharmacokinetic parameters (half-life, Vd, clearance, bioavailability) for trimethylamine in rats, with specific numeric values provided in the abstract. |
| `Gao_2016_2.pdf` | Gao X et al., Serum pharmacokinetics of choline, trim…, Bioscience, biotechnology,… (2016) | popPK | 9 | [10.1080/09168451.2016.1206813](https://doi.org/10.1080/09168451.2016.1206813) | [27405394](https://pubmed.ncbi.nlm.nih.gov/27405394) | The paper reports serum pharmacokinetics (Tmax, production) for TMA in mice, but specific numeric values for the parameters are not listed in the provided abstract text. |
| `Smith_1994.pdf` | Smith JL et al., Metabolism and excretion of methylamine…, Toxicology and applied phar… (1994) | popPK | 9 | [10.1006/taap.1994.1076](https://doi.org/10.1006/taap.1994.1076) | [8171437](https://pubmed.ncbi.nlm.nih.gov/8171437) | Paper reports quantitative kinetic parameters (blood concentration decay, monoexponential fit, apparent volume of distribution) for trimethylamine in rats, but specific numeric values are not explicitly listed in the provided text excerpt. |
| `Shimizu_2020.pdf` | Shimizu M et al., Trimethylamine N-oxygenation in cynomol…, Drug metabolism and pharmac… (2020) | popPK | 8 | [10.1016/j.dmpk.2020.07.001](https://doi.org/10.1016/j.dmpk.2020.07.001) | [32967780](https://pubmed.ncbi.nlm.nih.gov/32967780) | The paper reports pharmacokinetic parameters (half-lives, clearance) for trimethylamine in cynomolgus macaques, but specific numeric values are not present in the provided evidence text. |
| `Bielinska_2018.pdf` | Bielinska K et al., High salt intake increases plasma trime…, Nutrition (Burbank, Los Ang… (2018) | popPK | 7 | [10.1016/j.nut.2018.03.004](https://doi.org/10.1016/j.nut.2018.03.004) | [29705499](https://pubmed.ncbi.nlm.nih.gov/29705499) | The paper assesses TMA liver clearance and gut-blood barrier permeability, which are kinetic parameters, but the abstract states there were no significant differences and does not provide specific numeric values. |

<sub>queue written 2026-12-08 21:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Al-Waiz_1987 | not_relevant | 4 | 8 | The study examines the metabolism of trimethylamine N-oxide (TMAO) in subjects with a trimethylamine (TMA) oxidation deficiency, which is a diagnostic test for a metabolic disorder rather than a pharmacogenomic analysis of a specific drug (trimethylamine) where a genetic variant alters a standard PK/PD parameter. |
| PGx | Alberro_2018 | not_relevant | 0 | 0 | The paper is a computational study of chemical reaction mechanisms and does not report human pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Arias_2020 | not_relevant | 0 | 0 | This is a review on the relationship between gut microbiota, diet, and TMA/TMAO levels in the context of diseases, not a pharmacogenomic study on the PK/PD of a specific drug. |
| PGx | Ayesh_1989 | not_relevant | 0 | 0 | The paper studies the metabolism of pinacidil, not trimethylamine, and concludes that its N-oxidation is not linked to the trimethylamine N-oxidation polymorphism. |
| popPK | Bhandari_2018 | irrelevant | 0 | 0 | The paper is an analytical method development for measuring TMAO (a metabolite) and other compounds in urine, but it does not report any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for trimethylamine or its metabolites. |
| popPK | Bielinska_2018 | relevant | 7 | 0 | The paper assesses TMA liver clearance and gut-blood barrier permeability, which are kinetic parameters, but the abstract states there were no significant differences and does not provide specific numeric values. |
| popPK | Bloom_2013 | irrelevant | 0 | 0 | The paper focuses on nicotine metabolism and FMO3 genetics; trimethylamine is mentioned only as a clinical example of FMO3 function (trimethylaminuria) with no kinetic parameters reported for it. |
| popPK | Cabrera-Fuentes_2026 | irrelevant | 0 | 0 | The paper discusses Trimethylamine N-oxide (TMAO) and microbiome-host pathways in atherosclerosis, containing no quantitative toxicokinetic parameters for trimethylamine. |
| PGx | Cashman_2001 | not_relevant | 0 | 0 | The study reports population allele and genotype frequencies for FMO3 polymorphisms but does not measure or report changes in pharmacokinetic or pharmacodynamic parameters. |
| popPK | Chang_2022 | irrelevant | 0 | 0 | The study analyzes the association between serum TMAO levels and clinical outcomes in dialysis patients, reporting only statistical hazard ratios and concentration distributions rather than any toxicokinetic parameters. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The paper is a review on charge-reversal nanoparticles for drug delivery and does not report any toxicokinetic parameters for trimethylamine. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper focuses on the clearance of lipopolysaccharides (LPS) by a polymer; trimethylamine appears only as part of the polymer's name (trimethylamine N-oxide) and is not the subject of toxicokinetic analysis. |
| PGx | Cotrin_2025 | not_relevant | 0 | 0 | The paper reports metabolomic signatures of Parkinson's disease (where trimethylamine is a metabolite), not the pharmacokinetics or pharmacodynamics of a drug named trimethylamine. |
| popPK | Currò_2026 | irrelevant | 1 | 0 | This is a narrative review focusing on TMAO (the metabolite) and homocysteine in kidney disease, describing mechanisms qualitatively but providing no quantitative kinetic parameters for trimethylamine itself (such as specific rate constants, half-lives, or partition coefficients). |
| popPK | Davison_1981 | irrelevant | 2 | 0 | The paper reports on hepatic enzyme activity and thyroid function, providing no quantitative kinetic parameters (half-life, rate constants, clearance) for the disposition of trimethylamine itself. |
| popPK | DeVito_2026 | irrelevant | 2 | 0 | The paper presents a predictive PK model for probiotic dosing in TMAU but does not report quantitative toxicokinetic parameters (half-lives, clearance rates, partition coefficients) for trimethylamine itself, only absorption rates for precursors. |
| PGx | Dicks_2024 | not_relevant | 0 | 0 | The paper discusses TMAO as a microbial metabolite and its inflammatory effects in cardiovascular disease but does not report pharmacokinetic or pharmacodynamic parameters for trimethylamine influenced by specific gene variants in a pharmacogenomic context. |
| popPK | Dietzel_1980 | irrelevant | 0 | 0 | The paper studies tetramethylammonium (TMA+) as a tracer ion in cats, not the toxicokinetics of trimethylamine. |
| PGx | Dolphin_2000 | not_relevant | 2 | 5 | The paper describes a genetic variant affecting the metabolism of an endogenous compound (trimethylamine), not a pharmaceutical drug. |
| popPK | Donath-Miklos_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing the inflammatory mechanisms (NLRP3) and biomarker potential of uremic toxins (including TMAO) in CKD, but it does not report or extract specific quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for trimethylamine. |
| popPK | Endre_2011 | relevant | 2 | 2 | The paper reports qualitative changes and correlations in breath trimethylamine during dialysis, indicating clearance dynamics, but does not provide specific quantitative kinetic parameters (e.g., half-life, rate constants) in the provided text. |
| popPK | Evans_2023 | irrelevant | 0 | 0 | The paper is a review discussing trimethylamine N-oxide (TMAO) and cardiovascular outcomes in CKD, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance rates, partition coefficients) for trimethylamine (TMA) itself. |
| PGx | Fang_2022 | not_relevant | 0 | 0 | The paper is a review of multi-omics biomarkers for glycolipid metabolism disorders and does not report specific pharmacokinetic or pharmacodynamic effects of gene variants on trimethylamine. |
| popPK | Gagnon_2022 | irrelevant | 0 | 0 | The paper focuses on the diagnosis of Babesia microti infection using monoclonal antibodies and contains no data on trimethylamine toxicokinetics. |
| popPK | Gammaitoni_2002 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for oxycodone, not trimethylamine. |
| PGx | Gao_2016 | not_relevant | 0 | 0 | The paper focuses on structural modeling and molecular docking to explain binding mechanisms, rather than reporting quantitative pharmacokinetic or pharmacodynamic changes in patients based on genotype. |
| popPK | Gao_2016_2 | relevant | 9 | 2 | The paper reports serum pharmacokinetics (Tmax, production) for TMA in mice, but specific numeric values for the parameters are not listed in the provided abstract text. |
| PGx | Griffin_2007 | not_relevant | 1 | 0 | The paper describes the metabolic changes (increase in TMAO) induced by orotic acid in rats but does not investigate gene variants, genotypes, or pharmacogenomics. |
| PGx | Guo_2017 | not_relevant | 0 | 0 | The study reports genetic associations with a metabolic disorder (Trimethylaminuria) and the PK of a xenobiotic/precursor (choline/TMA), but trimethylamine is not a drug and the study does not report a pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Guo_2025 | irrelevant | 0 | 0 | The paper is a review of microbial metabolites in breast cancer and mentions trimethylamine N-oxide (a metabolite) regarding pharmacokinetics of chemotherapeutic drugs, but does not report any quantitative toxicokinetic parameters for trimethylamine itself. |
| popPK | Hai_2015 | irrelevant | 0 | 10 | The paper reports toxicokinetic parameters (clearance, volume of distribution) for trimethylamine oxide (TMAO), not trimethylamine (TMA), which is only mentioned as a precursor or an artifact of previous assays. |
| popPK | Hall_1989 | irrelevant | 0 | 0 | The paper studies boron-containing hypolipidemic agents (specifically aminoboranes and copper complexes), not trimethylamine itself, and reports lipid/receptor binding data rather than toxicokinetic parameters for trimethylamine. |
| popPK | Han_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for an anti-MASP-2 antibody (SHR-2010) and does not contain any data regarding the substance trimethylamine. |
| popPK | Han_2025_2 | irrelevant | 2 | 1 | The paper focuses on the mechanism of TMAO (a metabolite) inhibiting AHCY and altering epigenetics, lacking quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for trimethylamine itself. |
| PGx | Hartiala_2016 | not_relevant | 0 | 0 | The paper investigates genetic associations with plasma betaine and CAD risk; trimethylamine (TMA) is not the primary analyte nor is it a drug, and the study focuses on metabolic traits rather than drug pharmacokinetics or pharmacodynamics. |
| popPK | Hau_2026 | irrelevant | 0 | 0 | The paper is a narrative review on the gut microbiome in renal transplantation that mentions trimethylamine (TMA) and TMAO only as metabolic context, without providing any quantitative toxicokinetic parameters for trimethylamine. |
| popPK | Hauet_2000 | irrelevant | 0 | 0 | The paper studies the cytoprotectant trimetazidine, and trimethylamine is only mentioned as a biomarker of renal injury, not as the subject of toxicokinetic analysis. |
| popPK | Hsu_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing the TMA-TMAO axis in the context of disease biomarkers and epidemiology, without reporting any original quantitative toxicokinetic parameters (half-lives, clearance rates, partition coefficients) for trimethylamine itself. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The paper reports a method for measuring trimethylamine oxide (TMAO), a metabolite, but provides no quantitative kinetic parameters (half-life, clearance, etc.) for trimethylamine itself. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The paper reports on immunoPET imaging of Trop2 expression in cancer models and contains no data, parameters, or mention of trimethylamine. |
| popPK | Ionescu_2026 | irrelevant | 0 | 0 | The paper is a narrative review focusing on the inferential validity of TMAO as a cardiovascular biomarker and does not report quantitative toxicokinetic parameters for trimethylamine. |
| PGx | James_2023 | not_relevant | 5 | 5 | The paper investigates a pharmacogenomic effect (FMO3 genotype) on a PK parameter (AUC-TMAO), but the relationship was not statistically significant and no fitted effect size was reported. |
| popPK | Jesudas_2023 | irrelevant | 0 | 0 | The paper is a clinical review of the causes of thrombocytopenia (specifically HIT, DIC, and TMA) and does not contain any information regarding the toxicokinetics of trimethylamine. |
| popPK | Ji_2025 | irrelevant | 0 | 0 | The paper measures the clearance of trimethylamine N-oxide (TMAO), a distinct metabolite, rather than the subject substance trimethylamine. |
| popPK | Jiang_2023 | irrelevant | 0 | 0 | The paper studies gold nanoclusters, and "TMA" refers to a trimethylammonium moiety used for surface modification, not the toxicokinetics of the small molecule trimethylamine. |
| popPK | Jodele_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Jodele_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for eculizumab, not trimethylamine. |
| popPK | Jodele_2020 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of the drug eculizumab in the context of transplant-associated thrombotic microangiopathy, and trimethylamine is mentioned only as part of the disease acronym (TA-TMA), not as a studied substance with kinetic parameters. |
| popPK | Johnson_2018 | irrelevant | 0 | 0 | The study measures kinetic parameters (clearance, FMO activity) for Trimethylamine N-Oxide (TMAO), not Trimethylamine (TMA), and the substance TMA is not the subject of the kinetic analysis. |
| popPK | Kari_2021 | irrelevant | 0 | 0 | The paper is an optical sensing study where trimethylamine is used solely as a reagent to recover the sensor film, containing no toxicokinetic parameters for the substance. |
| PGx | Krueger_2002 | not_relevant | 5 | 2 | The paper discusses genetic polymorphisms in FMO enzymes that affect the metabolism of trimethylamine, but it describes phenotypic associations (TMAU) and enzyme activity rather than providing a fitted quantitative pharmacokinetic effect size for a specific genotype. |
| popPK | Labidi_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Lattard_2001 | irrelevant | 0 | 0 | The paper focuses on the cloning and sequence of rat FMO3 and uses trimethylamine only as a substrate to verify enzyme activity, without reporting any quantitative kinetic parameters (such as Km or Vmax) for the compound. |
| popPK | Li_2021 | irrelevant | 3 | 2 | The paper reports quantitative data for trimethylamine N-oxide (TMAO), not trimethylamine (TMA), and TMA is only mentioned as an analyte in human samples without specific kinetic parameter reporting. |
| popPK | Lindeke_1976 | irrelevant | 0 | 0 | The paper describes the chemical synthesis of deuterium-labeled trimethylamine for use as an internal standard in pharmacokinetics studies of choline and acetylcholine, and does not report any toxicokinetic parameters for trimethylamine itself. |
| PGx | Lindeke_1976 | not_relevant | 0 | 0 | The paper describes the chemical synthesis of deuterium-labeled trimethylamine and related compounds for use as internal standards, not the pharmacogenomic effects of genetic variants on their pharmacokinetics. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a narrative review focusing on gut microbiota metabolites (specifically TMAO, indoxyl sulfate, etc.) as biomarkers for acute kidney injury, and does not report quantitative toxicokinetic parameters (half-life, clearance, Vd, etc.) for trimethylamine itself. |
| PGx | Louck_2024 | not_relevant | 0 | 0 | The paper is a scoping review of GWAS/MR studies on choline metabolites and health outcomes, not a pharmacokinetic/pharmacodynamic study of the drug trimethylamine. |
| popPK | Lu_2024 | irrelevant | 0 | 0 | The paper measures the clearance of trimethylamine N-oxide (TMAO), not trimethylamine, and thus does not report toxicokinetic parameters for the target substance. |
| popPK | Luo_2025 | irrelevant | 0 | 0 | The paper is a review of gut microbiota metabolites in cancer immunotherapy that mentions trimethylamine-N-oxide (TMAO) but provides no toxicokinetic parameters for trimethylamine. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The paper is a narrative review on the gut-brain axis in ischemic stroke that mentions trimethylamine only as a metabolic precursor to TMAO, without reporting any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for trimethylamine. |
| popPK | Mair_2018 | irrelevant | 1 | 0 | The paper focuses on the toxicokinetics of trimethylamine-N-oxide (TMAO), a metabolite, while trimethylamine is only mentioned as a microbial precursor; no kinetic parameters for trimethylamine itself are reported. |
| popPK | Malgaj_2022 | irrelevant | 0 | 0 | The paper is a literature review of thrombotic microangiopathy associated with COVID-19 and contains no data or kinetic parameters for trimethylamine. |
| popPK | Mally_2005 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of ochratoxin A in rats, and trimethylamine N-oxide is only mentioned as a urinary metabolite/excretion product in response to OTA, not as the subject of kinetic parameter extraction. |
| popPK | Mancinelli_1995 | irrelevant | 0 | 0 | The study focuses on the renal disposition of L-carnitine and acetyl-L-carnitine, and trimethylamine-N-oxide is only mentioned as a metabolite that did not significantly affect the study's primary findings, providing no kinetic parameters for trimethylamine. |
| popPK | Margout_2009 | irrelevant | 0 | 0 | The paper concerns the antimalarial drug SAR97276, and trimethylamine is mentioned only as a component of the mobile phase buffer, not as the subject substance. |
| popPK | Marzo_1997 | irrelevant | 0 | 0 | The paper is a review of analytical methods for L-carnitine and its metabolites (including trimethylamine), but it does not report quantitative toxicokinetic parameters (half-life, clearance, etc.) for trimethylamine. |
| PGx | Massmig_2020 | not_relevant | 0 | 0 | The paper describes the enzymatic mechanism of bacterial CntAB in carnitine metabolism, not the pharmacogenomics of trimethylamine. |
| PGx | McAmis_2025 | not_relevant | 0 | 0 | The paper investigates the effect of blueberry chlorogenic acid content on bacterial metabolism, not the effect of human gene variants on PK/PD parameters. |
| popPK | Meyer_2016 | irrelevant | 0 | 0 | The paper focuses on dialysis clearance adequacy (Kt/V) and solute levels, specifically measuring trimethylamine oxide (a metabolite) rather than trimethylamine, and does not report toxicokinetic parameters for trimethylamine as the subject substance. |
| popPK | Mikačić_2024 | irrelevant | 0 | 0 | The paper is a clinical case report on atypical haemolytic-uraemic syndrome and eculizumab therapy, containing no data on trimethylamine toxicokinetics. |
| PGx | Miller_2014 | not_relevant | 2 | 2 | The paper reports an endogenous metabolic condition (TMAU) and genetic variants affecting the metabolism of a natural substance (trimethylamine), not a pharmacogenomic effect on the PK/PD of a specific drug. |
| popPK | Miyake_2017 | irrelevant | 0 | 0 | The paper reports kinetic parameters for the metabolite trimethylamine N-oxide (TMAO), not the subject substance trimethylamine itself. |
| popPK | Mizuno_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for eculizumab, not trimethylamine. |
| popPK | Morita_1990 | irrelevant | 0 | 0 | The paper reports clinical outcomes of a furocoumarin treatment, not toxicokinetic parameters for the substance trimethylamine. |
| PGx | Muzsik-Kazimierska_2022 | not_relevant | 0 | 0 | The study reports observational associations between nutrient levels and fatty liver, with no intervention to assess a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of trimethylamine as a drug. |
| popPK | Naghipour_2021 | irrelevant | 0 | 0 | The paper is a review of trimethylamine N-oxide (TMAO), the oxidized metabolite, and does not report quantitative toxicokinetic parameters for trimethylamine itself. |
| PGx | ODonoghue_2014 | not_relevant | 0 | 0 | The paper studies the metabolic adaptation of an archaeal organism to genetic code reduction, not the pharmacokinetics or pharmacodynamics of trimethylamine as a drug. |
| popPK | Ogden_1988 | irrelevant | 0 | 0 | The paper describes a microbiological medium for distinguishing bacteria, and trimethylamine oxide is only a chemical component of the medium, not the subject of toxicokinetic analysis. |
| popPK | Okuno_1991 | irrelevant | 0 | 0 | The paper focuses on autoantibodies and therapeutic response in hepatitis B patients and does not report any toxicokinetic parameters for trimethylamine. |
| popPK | Olek_2026 | irrelevant | 0 | 0 | The paper is a narrative review focused on Trimethylamine N-oxide (TMAO) as an exposure biomarker in exercise physiology, not on the toxicokinetic parameters of Trimethylamine (TMA); it reports population concentrations and associations rather than kinetic rate constants or partition coefficients. |
| popPK | Ongwandee_2005 | irrelevant | 0 | 0 | The paper studies the physical sorption of trimethylamine to mineral surfaces in an environmental context, providing no biological or toxicokinetic parameters (e.g., half-life, clearance) for any living species. |
| popPK | Pelletier_2019 | irrelevant | 0 | 0 | The paper focuses on the renal clearance and handling of trimethylamine-N-oxide (TMAO), a metabolite, rather than reporting quantitative kinetic parameters (half-life, clearance, partition coefficients) for trimethylamine (TMA) itself. |
| popPK | Peng_2026 | irrelevant | 0 | 0 | The paper is a review on the mechanistic links between inflammatory bowel disease and Alzheimer's disease, mentioning trimethylamine N-oxide (TMAO) as a metabolite but providing no kinetic parameters for trimethylamine. |
| popPK | Petriello_2018 | irrelevant | 0 | 0 | The study is an epidemiological cross-sectional analysis measuring steady-state associations between dioxin exposure and TMAO levels, without reporting any quantitative toxicokinetic parameters (half-life, clearance, rate constants) for trimethylamine or TMAO. |
| PGx | Phillips_2020 | not_relevant | 3 | 5 | The paper discusses the metabolism of trimethylamine (a metabolite or endogenous compound, not a therapeutic drug) and FMO3 variants affecting this metabolic pathway (PK of TMA), but does not report the PK/PD of a specific drug. |
| popPK | Ravid_2021 | irrelevant | 0 | 0 | The paper is a review of uraemic toxins in CKD and mentions TMAO (a metabolite of TMA) but does not report any quantitative toxicokinetic parameters for trimethylamine itself. |
| PGx | Ryu_2004 | not_relevant | 0 | 0 | The paper investigates the post-translational modification of FMO3 by nitric oxide (S-nitrosylation) in inflamed liver, not a pharmacogenomic effect of a specific gene variant or genotype on trimethylamine kinetics. |
| popPK | Samanthapudi_2026 | irrelevant | 0 | 0 | The paper focuses on Trimethylamine-N-oxide (TMAO), a different substance from the target Trimethylamine (TMA), and contains no quantitative kinetic parameters for the target. |
| popPK | Sapa_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study measuring plasma and urine concentrations of TMAO (a metabolite) in humans to assess cardiovascular mortality risk, reporting no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Sardas_1996 | irrelevant | 3 | 1 | The study measures metabolic capacity (TMA to TMAO excretion ratio) in a cross-sectional population study without reporting explicit kinetic rate constants, half-lives, or partition coefficients required for toxicokinetic modeling. |
| popPK | Sarma_2026 | irrelevant | 0 | 0 | The paper is a review of microbiome-derived metabolites in inflammation that mentions trimethylamine N-oxide (a metabolite) as a signaling molecule, but it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for trimethylamine itself. |
| popPK | Sastre-Martínez_2026 | irrelevant | 0 | 0 | The paper is a case report on cytomegalovirus-associated thrombotic microangiopathy and does not contain any toxicokinetic data for trimethylamine. |
| popPK | Scimone_2021 | irrelevant | 0 | 0 | The paper is a case report on the management of secondary trimethylaminuria and does not report quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for trimethylamine. |
| popPK | Shimizu_2020 | relevant | 8 | 1 | The paper reports pharmacokinetic parameters (half-lives, clearance) for trimethylamine in cynomolgus macaques, but specific numeric values are not present in the provided evidence text. |
| popPK | Shimizu_2021 | irrelevant | 0 | 0 | Trimethylamine is used solely as a perpetrator drug to study the interaction with itopride; the paper reports pharmacokinetic parameters for itopride, not trimethylamine. |
| popPK | Shimizu_2025_2 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Sitkin_2016 | not_relevant | 0 | 0 | The text describes metabolic dysbiosis and microbial metabolites like trimethylamine in a general physiological/disease context, not pharmacogenomic effects on drug PK/PD. |
| PGx | Smallwood_2016 | not_relevant | 0 | 0 | The paper is a review of choline metabolism genetics and discusses trimethylamine N-oxide (TMAO) as a biomarker/metabolite, not as a drug subject to pharmacokinetic or pharmacodynamic analysis. |
| popPK | Smith_1994 | relevant | 9 | 3 | Paper reports quantitative kinetic parameters (blood concentration decay, monoexponential fit, apparent volume of distribution) for trimethylamine in rats, but specific numeric values are not explicitly listed in the provided text excerpt. |
| PGx | Song_2021 | not_relevant | 0 | 0 | The paper studies a genetic effect on lipid metabolism and TMAO levels in chickens, not a pharmacokinetic or pharmacodynamic effect of a drug (trimethylamine is a metabolite/endogenous compound, not the administered drug in this context). |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper is a review of the gut-fat-heart axis and cardiovascular disease mechanisms; trimethylamine appears only in the context of its metabolite TMAO, with no quantitative toxicokinetic parameters reported. |
| popPK | Sun_2026_2 | irrelevant | 0 | 0 | The paper is a review of gut microbiota and hypertension that discusses Trimethylamine N-oxide (TMAO) and mentions Trimethylamine (TMA) only as a microbial precursor to TMAO, without providing any quantitative toxicokinetic parameters (half-lives, clearance, partition coefficients) for TMA itself. |
| PGx | Synoradzki_2019 | not_relevant | 0 | 0 | The paper discusses the metabolic fate of citicoline and choline to TMA/TMAO but does not report any pharmacogenomic effects (gene variants/genotypes) on PK/PD parameters. |
| popPK | Tanaka-Kanegae_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lysophosphatidylcholine and glycerophosphocholine, mentioning trimethylamine N-oxide (TMAO) only as a measured metabolite that did not significantly change, with no kinetic parameters reported for trimethylamine itself. |
| PGx | Teft_2017 | not_relevant | 7 | 2 | TMAO is an endogenous metabolite, not a drug, so it does not qualify for a pharmacogenomic effect on a drug PK/PD parameter. |
| PGx | Teresa_2006 | not_relevant | 0 | 0 | The paper reports genetic variants in FMO3 associated with the metabolic disorder trimethylaminuria, but trimethylamine is the substrate causing the disorder, not a drug administered in a pharmacokinetic study. |
| popPK | Thajudeen_2013 | irrelevant | 0 | 0 | The paper is a clinical case report on atypical hemolytic uremic syndrome treated with eculizumab and contains no data regarding trimethylamine. |
| popPK | Tourountzis_2022 | irrelevant | 0 | 0 | The paper is a review of the gut microbiome in chronic kidney disease and discusses Trimethylamine (TMA) only as a precursor to TMAO; it does not report quantitative toxicokinetic parameters (e.g., clearance, half-life) for TMA itself. |
| PGx | Uno_2026 | not_relevant | 3 | 10 | The study measures enzymatic activity (metabolic rate/kinetics) of FMO isoforms on trimethylamine in vitro using recombinant proteins, not in vivo pharmacokinetic or pharmacodynamic parameters (e.g., AUC, Cmax, half-life, or physiological response) of the drug trimethylamine in a subject. |
| popPK | Uy_2009 | irrelevant | 0 | 0 | The paper reports a case of bevacizumab-induced renal thrombotic microangiopathy and contains no data or mention of trimethylamine toxicokinetics. |
| popPK | Vaccarin_2022 | irrelevant | 0 | 0 | The paper studies trimethylangelicin (an angelicin derivative), not trimethylamine, as the subject substance. |
| popPK | Varughese_2025 | irrelevant | 0 | 0 | The paper reports a clinical case of amoxicillin-induced kidney injury and contains no data or parameters related to trimethylamine. |
| popPK | Vesterkvist_2003 | irrelevant | 0 | 0 | The paper studies microcystins in lipid monolayers and uses trimethylamine (specifically TMA-DPH) only as a fluorescent probe to measure membrane fluidity, not as the subject substance for toxicokinetic analysis. |
| PGx | Wallrabenstein_2013 | not_relevant | 1 | 1 | The paper investigates the receptor pharmacology of the olfactory receptor TAAR5 and tests for SNPs associated with anosmia, but does not report on the pharmacokinetics or pharmacodynamics of trimethylamine as a drug or the impact of genetics on its systemic metabolic parameters (e.g., clearance, bioavailability). |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper focuses on a nanoparticle delivery system for the chemotherapy drug temozolomide, and "TMA" in the context likely refers to a targeting moiety or membrane component, not the toxicokinetics of the substance trimethylamine. |
| popPK | Wayne_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for an immunotoxin (moxetumomab pasudotox) and contains no kinetic parameters for trimethylamine. |
| popPK | Xiang_2024 | irrelevant | 0 | 0 | The paper focuses on barium titanate nanoparticles for cancer therapy and does not report any toxicokinetic parameters for trimethylamine. |
| PGx | Xu_2017 | not_relevant | 3 | 5 | The paper reports genotype associations with FMO3 protein abundance (an enzyme level), not direct pharmacokinetic or pharmacodynamic parameters of trimethylamine. |
| popPK | Yamazaki_2026 | irrelevant | 0 | 0 | The paper is a review on drug-metabolizing enzymes (P450, FMO) where trimethylamine is only mentioned as a substrate for FMO3 in the context of trimethylaminuria genetics, without providing any quantitative kinetic parameters (half-life, clearance, partition coefficients, etc.) for trimethylamine. |
| PGx | Yamazaki_2026 | not_relevant | 0 | 0 | The paper is a general review on PK modeling and mentions FMO3 polymorphism only in the context of metabolizing food-derived trimethylamine N-oxide, not as a pharmacogenomic study of the drug trimethylamine itself. |
| popPK | Yamazaki_2026_2 | irrelevant | 0 | 0 | The paper describes general PBPK modeling methods for a wide array of chemicals and mentions trimethylamine only in the context of FMO3 polymorphism assessment via urine testing, without providing specific quantitative toxicokinetic parameters for trimethylamine. |
| PGx | Yamazaki_2026_2 | not_relevant | 2 | 0 | The paper discusses FMO3 polymorphism and trimethylamine N-oxide as a marker of metabolic capacity in the context of PBPK modeling, but does not report specific pharmacogenomic effects on the PK/PD parameters of trimethylamine itself as a drug. |
| popPK | Young_1996 | irrelevant | 0 | 0 | The paper reports on cyclosporine-associated thrombotic microangiopathy in transplant patients and contains no data regarding trimethylamine. |
| PGx | Youngblut_2015 | not_relevant | 0 | 0 | The paper studies methanogenic archaea and their use of trimethylamine as a metabolic substrate, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a mechanistic and epidemiological study on kidney stones where TMA/TMAO levels are reported as biomarkers of disease, but no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for trimethylamine are provided. |
| popPK | Zheng_2016 | irrelevant | 0 | 0 | The paper investigates tear clearance rates using saline and optical coherence tomography, with no data, mention, or testing of trimethylamine. |
| popPK | Zou_2021 | irrelevant | 0 | 0 | The paper studies the pathophysiological effects and circulating levels of trimethylamine N-oxide (TMAO) in rats, not the toxicokinetic parameters (half-life, clearance, partition coefficients) of trimethylamine itself. |
| popPK | da_2019 | irrelevant | 0 | 0 | The paper studies partition behavior in aqueous two-phase systems using trimethylamine N-oxide (TMAO) as an additive, not the toxicokinetics of trimethylamine. |
| PGx | de_2021 | not_relevant | 0 | 0 | The paper describes microbial ecology and genomic adaptations of methanogens, not human pharmacogenomics affecting the PK/PD of a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrimethylamine%5D&amp;body=Drug%3A%20trimethylamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_trimethylamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 21:04 UTC</sub>
