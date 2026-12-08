<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Ryanodine&quot;}]"></div>

# Ryanodine

- **generic name:** Ryanodine
- **T3DB:** [T3D4066](http://www.t3db.ca/toxins/T3D4066) · **PubChem:** [CID 441753](https://pubchem.ncbi.nlm.nih.gov/compound/441753)

## About

Ryanodine is a poisonous alkaloid found in the South American plant Ryania speciosa (Flacourtiaceae). It was originally used as an insecticide. The compound has extremely high affinity to the open-form ryanodine receptor, a group of calcium channels found in skeletal muscle, smooth muscle, and heart muscle cells. …

- **Category:** Pesticide, Natural Toxin, Plant Toxin
- **Sources and uses:** This is a natural compound that is used as a pesticide.
- **Mechanism of toxicity:** Ryanodine has extremely high affinity to the open-form ryanodine receptor, a group of calcium channels found in skeletal muscle, smooth muscle, and heart muscle cells. It binds with such high affinity to the receptor that it was used as a label for the first purification of that class of ion channels and gave its name to it. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4066">T3DB T3D4066</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 15662-33-6</small></p>

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **RYR1** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Hoppe_2016](drugs/toxin_ryanodine/pgx_Hoppe_2016_RYR1_safety.md) | Hoppe K et al., Hypermetabolism in B-lymphocytes from m…, Scientific reports (2016) | [10.1038/srep33372](https://doi.org/10.1038/srep33372) |
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **CACNA1S** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Hoppe_2021](drugs/toxin_ryanodine/pgx_Hoppe_2021_CACNA1S_safety.md) | Hoppe K et al., Relevance of pathogenicity prediction t…, Scientific reports (2021) | [10.1038/s41598-021-82024-7](https://doi.org/10.1038/s41598-021-82024-7) |
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **RYR1** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Hoppe_2021](drugs/toxin_ryanodine/pgx_Hoppe_2021_RYR1_safety.md) | Hoppe K et al., Relevance of pathogenicity prediction t…, Scientific reports (2021) | [10.1038/s41598-021-82024-7](https://doi.org/10.1038/s41598-021-82024-7) |
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **RYR1** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Santulli_2025](drugs/toxin_ryanodine/pgx_Santulli_2025_RYR1_safety.md) | Santulli G, Statins, skeletal muscle, and ryanodine…, Cardiovascular diabetology.… (2025) | [10.1186/s40842-025-00267-z](https://doi.org/10.1186/s40842-025-00267-z) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ryanodine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CACNA1S (safety_allele), RYR1 (safety_allele).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 09:54 | 54:11 | 0/0/0 | 0/0/0 | 4/0/0 | 842,486/40,082 | ollama / glm-5.3-flash | 50 | 13/37 | 50/0 | 0 |

## Coverage

- **PubMed hits:** 247 matched, 160 returned
- **screened:** 28  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Noda_2020.pdf` | Noda Y et al., Functional analysis of newly identified…, Journal of anesthesia (2020) | pd | 4 | [10.1007/s00540-020-02803-w](https://doi.org/10.1007/s00540-020-02803-w) | [32535660](https://www.ncbi.nlm.nih.gov/pubmed/32535660) | metadata signals extractable PD data (EC50) |
| `Han_2024.pdf` | Han C et al., Genome-wide analysis of detoxification…, Chemosphere (2024) | pgx | 5 | [10.1016/j.chemosphere.2024.143623](https://doi.org/10.1016/j.chemosphere.2024.143623) | [39481490](https://www.ncbi.nlm.nih.gov/pubmed/39481490) | metadata signals extractable PGX data (CYP9A40) |
| `Marciante_2011.pdf` | Marciante KD et al., Cerivastatin, genetic variants, and the…, Pharmacogenetics and genomi… (2011) | pgx | 5 | [10.1097/FPC.0b013e328343dd7d](https://doi.org/10.1097/FPC.0b013e328343dd7d) | [21386754](https://www.ncbi.nlm.nih.gov/pubmed/21386754) | metadata signals extractable PGX data (CYP2C8) |

<sub>queue written 2026-12-06 09:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akita_2008 | irrelevant | 0 | 0 | Ryanodine appears only as the receptor (RyR) in a biophysical study of Ca2+-induced Ca2+ release; no toxicokinetic parameters for ryanodine are reported. |
| popPK | Alkazmi_2023 | irrelevant | 0 | 0 | Review discussing dantrolene and ryanodine receptors in COVID-19 with no kinetic parameters for ryanodine itself. |
| popPK | Ashna_2020 | irrelevant | 0 | 0 | This is a pharmacological study of phenytoin/dantrolene inhibition of cardiac RyR2 channels; ryanodine appears only in the receptor name (SPRY/ryanodine receptor domain), with no ryanodine toxicokinetic parameters reported. |
| popPK | Barnes_2020 | irrelevant | 0 | 0 | Ryanodine appears only as a receptor target in a synaptic plasticity study; no toxicokinetic parameters for ryanodine are reported. |
| PGx | Beam_2017 | not_relevant | 5 | 2 | Review discusses CACNA1S mutations as risk factors for malignant hyperthermia susceptibility, but reports no effect on ryanodine PK/PD parameters. |
| popPK | Bhattacharyya_1995 | irrelevant | 1 | 5 | This is a pharmacodynamic study of ryanodine's block of a potassium channel (Hill equation IC50), not any toxicokinetic parameter such as half-life, clearance or disposition. |
| popPK | Bird_2016 | irrelevant | 0 | 0 | Ryanodine appears only as the receptor target; the kinetic/toxicity parameters belong to cyantraniliprole, not ryanodine. |
| popPK | Biswas_2024 | irrelevant | 0 | 0 | Ryanodine appears only as the name of a receptor docking target for plant phytochemicals; there is no toxicokinetic parameter for the substance ryanodine. |
| popPK | Blackwell_2023 | irrelevant | 0 | 0 | The kinetic parameters (half-life, Cmax, AUC, IC50) belong to ent-verticilide; ryanodine appears only as the name of the receptor (RyR2), not the subject substance. |
| PGx | Boaventura_2020 | not_relevant | 2 | 3 | Reports a RyR target-site mutation conferring resistance to diamide insecticides (resistance ratios), not an effect of genotype on a PK/PD parameter of ryanodine itself, and no fitted effect size. |
| PGx | Bongianino_2017 | not_relevant | 1 | 3 | Study of RYR2 mutation silencing on arrhythmia phenotype, not a pharmacogenomic effect on PK/PD parameter of the drug ryanodine. |
| popPK | Bosch_2018 | irrelevant | 0 | 0 | This is a susceptibility/bioassay study of chlorantraniliprole on codling moth; ryanodine appears only via "ryanodine receptor" mechanism, with no ryanodine toxicokinetic parameters. |
| PGx | Brennan_2019 | not_relevant | 2 | 1 | Mouse disease model of RYR1 mutations; no drug ryanodine PK/PD pharmacogenomic effect reported. |
| PGx | Burckhardt_2016 | not_relevant | 2 | 8 | Studies transporter interactions of dantrolene (inhibitor/substrate) but reports no gene variant/genotype effect on PK/PD parameters. |
| PGx | Carinci_2022 | not_relevant | 0 | 0 | Case report of a CPVT diagnosis with an unreported RYR2 variant; no pharmacokinetic or pharmacodynamic effect of the variant on any drug parameter was assessed or reported. |
| popPK | Castonguay_2002 | irrelevant | 0 | 0 | Ryanodine appears only as a descriptor of Ca2+ stores in frog nerve terminals; no kinetic parameters for ryanodine are reported. |
| popPK | Chami_2020 | irrelevant | 0 | 0 | This is a review of ER calcium signaling in Alzheimer's disease; ryanodine appears only as ryanodine receptors, not as a substance with any toxicokinetic parameters. |
| PGx | Chang_2020 | not_relevant | 2 | 3 | Paper studies RYR1 mutation effects on muscle bioenergetics, not on ryanodine PK/PD parameters. |
| popPK | Chang_2025 | irrelevant | 0 | 0 | Review of mitochondrial calcium and AF mechanisms; ryanodine appears only as the RyR2 receptor name, with no toxicokinetic parameters for the substance itself. |
| popPK | Cheung_2015 | irrelevant | 0 | 0 | Ryanodine appears only as a receptor target in describing dantrolene; no kinetic parameters for ryanodine are reported. |
| popPK | Chuang_2022 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological tool (receptor blocker) with no kinetic parameters for ryanodine itself. |
| popPK | Cindrić_2026 | irrelevant | 0 | 0 | Ryanodine appears only as "ryanodine receptor" (a target name); the paper's kinetic mentions (caffeine half-life) concern caffeine, not ryanodine, and no ryanodine parameters exist. |
| popPK | Clementi_1998 | irrelevant | 0 | 0 | Ryanodine appears only as the ryanodine receptor mechanism with no toxicokinetic parameters for the substance. |
| PGx | Cui_2017 | not_relevant | 0 | 0 | Review on calcium signaling in cancer; no pharmacogenomic effect of gene variants on ryanodine PK/PD parameters reported. |
| PGx | DSouza_2024 | not_relevant | 1 | 1 | Bioinformatics PPI network study mentioning RYR2 as a gene target; no pharmacogenomic effect on any PK/PD parameter of ryanodine is reported. |
| popPK | Dayanithi_1995 | irrelevant | 0 | 3 | Ryanodine appears only as a pharmacological tool (10 µM) with no toxicokinetic parameter of any kind. |
| popPK | Dayanithi_2010 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological tool affecting Ca2+ signaling in mouse retinal ganglion cells; no toxicokinetic parameters of ryanodine are reported. |
| popPK | Do_2026 | irrelevant | 0 | 0 | The substance studied is ent-verticilide (a RyR2 inhibitor); ryanodine appears only as the receptor target name, and none of the kinetic parameters (clearance, half-life, Vd) pertain to ryanodine itself. |
| popPK | Do_2026_2 | irrelevant | 0 | 0 | The paper's subject substance is ent-verticilide (a RyR2 inhibitor); ryanodine appears only in the name of the receptor target, and none of the kinetic parameters (half-lives, clearances, bioavailability) belong to ryanodine. |
| popPK | Ezzaher_1992 | irrelevant | 0 | 0 | Ryanodine is used as a pharmacological tool on cardiac function; no kinetic parameters (half-life, rate constants, clearance) for ryanodine are reported, only a functional dose-response. |
| PGx | Famili_2023 | not_relevant | 1 | 2 | Paper discusses RYR1 variants and pancreatitis risk, not effects of ryanodine PK/PD parameters. |
| popPK | Felder_2002 | irrelevant | 0 | 0 | The paper studies ryanodine receptor localization in skeletal muscle, not ryanodine toxicokinetics; no kinetic parameters for the substance ryanodine exist anywhere. |
| popPK | Fiekers_2001 | irrelevant | 0 | 0 | Ryanodine appears only as an experimental blocking tool on calcium signaling, with no kinetic parameters of ryanodine itself. |
| PGx | Filipova_2018 | not_relevant | 0 | 0 | The paper is a transcriptomics study of RYR1/Cav1.1 knockout muscle development with no ryanodine drug administration or PK/PD parameters. |
| popPK | Flores-Tamez_2019 | irrelevant | 0 | 0 | The paper studies the ryanodine receptor (RyR2) and peroxynitrite effects on Ca²⁺ handling in rat myocytes; ryanodine itself is the subject of no kinetic parameters whatsoever. |
| popPK | Galeotti_2005 | irrelevant | 0 | 0 | Ryanodine is used only as a pharmacological tool (receptor antagonist) in a mouse antinociception study; no kinetic parameters for ryanodine are reported. |
| popPK | Gaur_2019 | irrelevant | 0 | 0 | The subject substance is glyphosate; ryanodine appears only as the ryanodine receptor gene (ryr2a), with no kinetic parameters for ryanodine. |
| popPK | Giannini_1995 | irrelevant | 0 | 0 | no_text gate: only 83 chars of text extracted (&lt; 400) |
| popPK | Gilzad-Kohan_2012 | irrelevant | 1 | 0 | The pharmacokinetic parameters belong to glucosamine; ryanodine is only a receptor protein measured, not a toxicokinetic subject. |
| popPK | Granillo_2019 | irrelevant | 0 | 0 | Ryanodine only appears in "RyR-activating PCBs" (receptor mechanism category) — no ryanodine toxicokinetic parameters are reported. |
| popPK | Guidarelli_2019 | irrelevant | 0 | 0 | Ryanodine only appears via the ryanodine receptor as a mechanistic component; no toxicokinetic parameters for ryanodine are reported. |
| popPK | Guo_2009 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological inhibitor of ryanodine receptors in a Ca2+ handling study; no toxicokinetic parameters for ryanodine are reported. |
| popPK | Han_2024 | irrelevant | 0 | 0 | no_text gate: only 126 chars of text extracted (&lt; 400) |
| PGx | Han_2024 | not_relevant | 1 | 0 | Study examines CYP9A40-mediated diamide insecticide resistance in insects, not a gene effect on a PK/PD parameter of ryanodine. |
| popPK | Heijnis_1991 | irrelevant | 1 | 3 | Ryanodine appears only as a comparator drug in a pharmacodynamic (pD2) study; no toxicokinetic parameter for ryanodine is reported, though pD2 values were likely in figures/tables from the paper. |
| popPK | Henrich_2008 | irrelevant | 0 | 0 | Ryanodine is used only as a pharmacological tool to probe ER calcium stores; no toxicokinetic parameters are reported. |
| popPK | Hohenegger_1999 | irrelevant | 0 | 0 | Ryanodine appears only as the name of the receptor, not as a studied substance, and no toxicokinetic parameters are reported. |
| PGx | Hsu_2024 | not_relevant | 0 | 0 | The paper studies RYR2 polymorphisms and cancer susceptibility/clinicopathology, not pharmacogenomic effects on PK/PD parameters of ryanodine. |
| PGx | Hu_2022 | not_relevant | 3 | 2 | Ryanodine here refers to endogenous RYR2 receptor phosphorylation, not the drug ryanodine; no PK/PD parameter of a drug is reported by genotype. |
| popPK | Huang_2021 | irrelevant | 0 | 0 | Ryanodine is not the subject; the paper studies diamide insecticide resistance via ryanodine receptor mutations in insects, with no toxicokinetic parameters for ryanodine. |
| popPK | Iino_1991 | irrelevant | 0 | 0 | Ryanodine appears only as an experimental treatment tool to disable CICR in guinea pig smooth muscle; no toxicokinetic parameters for ryanodine are reported. |
| popPK | Iino_1993 | irrelevant | 0 | 0 | Ryanodine is used only as a pharmacological tool to deplete calcium stores in a physiology review; no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for ryanodine are reported. |
| popPK | Jackson_2006 | irrelevant | 0 | 0 | Ryanodine is used only as a pharmacological tool on ryanodine-sensitive Ca2+ stores; no toxicokinetic parameters of ryanodine are reported. |
| PGx | Jang_2023 | not_relevant | 2 | 7 | This paper links RYR2 polymorphisms to bleeding risk with DOACs; it does not report an effect of gene variants on any PK/PD parameter of the drug ryanodine (RYR2 is the receptor gene, not the drug, and bleeding is a safety outcome, not a PK/PD parameter). |
| popPK | Jaque-Fernandez_2020 | irrelevant | 0 | 0 | Ryanodine appears only as the ryanodine receptor (RYR1) channel; no toxicokinetic parameters for ryanodine itself are reported. |
| popPK | Jia_2018 | irrelevant | 0 | 0 | Ryanodine here is only a radioligand ([3H]ryanodine binding) for studying lead's effect on ryanodine receptors; no toxicokinetic parameters for ryanodine are reported. |
| PGx | Kaminski_2001 | not_relevant | 0 | 0 | No gene variant/genotype effect on ryanodine PK/PD parameters; only mentions nitric oxide affecting the ryanodine receptor. |
| popPK | Kamishima_2000 | irrelevant | 0 | 0 | Ryanodine is used only as a pharmacological tool (30 µM Ca2+-release inhibitor) in rat arterial smooth muscle cells; no toxicokinetic parameters of ryanodine are reported. |
| popPK | Kaneko_2024 | irrelevant | 0 | 0 | The substance studied is M201-A (a benzothiazepine drug); ryanodine appears only as the receptor (RyR2) target, not as the subject substance, so no toxicokinetic parameters for ryanodine exist. |
| PGx | Kaura_2026 | not_relevant | 1 | 2 | Ryr1 genotype effects are shown on mitochondrial OCR in myotubes, not on PK/PD parameters of ryanodine or any drug; ryanodine was not administered in the study. |
| popPK | Kavyasri_2023 | irrelevant | 0 | 0 | Ryanodine appears only as receptor mechanism; no kinetic parameters for ryanodine itself are reported, only LC50 values of novel compounds. |
| PGx | Khodabukus_2024 | not_relevant | 2 | 3 | Ryanodine is not administered as a drug; the paper studies dantrolene/vamorolone effects in dysferlin-mutant (DYSF) tissue-engineered muscle, with no PK/PD parameters or pharmacogenomic effect of variants on ryanodine disposition or response. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | Ryanodine appears only as ryanodine receptors mentioned in a PFAS mechanism review; the subject substances are PFAS, with no kinetic parameters for ryanodine itself. |
| popPK | Kimura_2023 | irrelevant | 0 | 0 | Ryanodine appears only as the name of the receptor (RyR); the studied substance is chlorantraniliprole, and no kinetic parameters for ryanodine are reported. |
| PGx | Klingler_2016 | not_relevant | 2 | 0 | Review discusses RyR1 mutations' role in malignant hyperthermia susceptibility generally, with no PK/PD parameter effects of ryanodine or specific genotypes reported. |
| popPK | Kondo_2018 | irrelevant | 0 | 0 | The paper studies RYR1 receptor mutations and responses to caffeine and 4-chloro-m-cresol; the substance ryanodine is not the subject and no toxicokinetic parameters for it are reported. |
| PGx | Kong_2016 | not_relevant | 0 | 0 | Paper only annotates ryanodine receptor genes in a worm genome; no drug PK/PD effect reported. |
| popPK | Kortus_2016 | irrelevant | 1 | 2 | Ryanodine appears only as a pharmacological tool applied to Ca²⁺ mobilisation in rat neurones; no toxicokinetic parameters (half-life, clearance, partitioning, etc.) for ryanodine are reported or extractable. |
| popPK | Kumar_2020 | irrelevant | 0 | 0 | Ryanodine appears only via ryanodine receptor pharmacology (antagonists dantrolene/JTV519); no toxicokinetic parameters for ryanodine are reported. |
| PGx | Kuwabara_2026 | not_relevant | 2 | 5 | The paper concerns the drug oxytocin (not ryanodine) with a PD/efficacy effect modulated by RYR2 genotype; ryanodine itself is not administered or measured. |
| popPK | Lai_1998 | irrelevant | 0 | 0 | Ryanodine appears only as the ryanodine receptor in a protein interaction study; no toxicokinetic parameters for ryanodine are reported. |
| PGx | Lamboley_2021 | not_relevant | 0 | 0 |  |
| popPK | Lazarewicz_1998 | irrelevant | 1 | 2 | Ryanodine is used as a pharmacological tool probing calcium release; the kinetic parameters (45Ca flux rates) belong to calcium, not to ryanodine's own toxicokinetics. |
| popPK | Ledbetter_1994 | irrelevant | 0 | 0 | This is about ryanodine receptor mRNA expression in pig tissues, not toxicokinetics of the compound ryanodine, and contains no kinetic parameters. |
| popPK | Lee_2002 | irrelevant | 0 | 0 | Ryanodine appears only as a receptor (RyR1) name; no toxicokinetic parameters of the substance ryanodine are reported. |
| PGx | Lee_2015 | not_relevant | 0 | 0 | Reports RYR2 variant association with CVS disease risk, not any PK/PD parameter of a drug. |
| popPK | Lefevre_1991 | irrelevant | 0 | 0 | Ryanodine appears only as an analytical/experimental reagent (calcium-release blocker) in an electrophysiology study of D600 on rat myocytes; no toxicokinetic parameters for ryanodine. |
| popPK | Li_2015 | irrelevant | 0 | 0 | This is a gene-expression/insecticide-resistance study on ryanodine receptors in Plutella xylostella, with no toxicokinetic parameters (half-life, rate constants, clearance, etc.) for ryanodine itself; ryandine appears only as the receptor name. |
| popPK | Li_2022 | irrelevant | 1 | 8 | The kinetic parameters (CL 0.33 mL/(min*kg), Vd 0.51 L/kg) belong to dantrolene, not to ryanodine, which appears only as the RyR1 receptor name. |
| PGx | Liang_2024 | not_relevant | 0 | 0 | No drug ryanodine or PK/PD parameter is studied; it concerns RYR1 mutations and Ca2+ handling. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | Ryanodine appears only as the receptor target for new insecticides; no toxicokinetic parameters of ryanodine are reported. |
| popPK | Lopes_2019 | irrelevant | 0 | 0 | Ryanodine appears only as a receptor name, not as a studied substance; no ryanodine kinetic parameter is reported. |
| PGx | Loy_2012 | not_relevant | 2 | 5 | Effects are gene-variant changes on caffeine/4-CMC Ca2+ release parameters; ryanodine appears only as the receptor name (RyR1), not as a drug with PK/PD effects. |
| popPK | Lv_2021 | irrelevant | 0 | 0 | Ryanodine appears only via the ryanodine receptor in an insecticide-resistance study; no toxicokinetic parameters for ryanodine substance are reported. |
| PGx | Marciante_2011 | not_relevant | 3 | 5 | The drug is cerivastatin, not ryanodine; RYR2 variants associate with rhabdomyolysis risk (an adverse event), not a PK or PD parameter of ryanodine. |
| popPK | Marks_1989 | irrelevant | 0 | 0 | Paper is about molecular cloning of the ryanodine receptor protein in rabbit skeletal muscle, with no toxicokinetic parameters (half-life, rate constants, etc.) of ryanodine itself. |
| popPK | Marziali_1996 | irrelevant | 0 | 0 | Paper is about ryanodine receptor cDNA cloning, not toxicokinetic parameters of ryanodine itself. |
| PGx | Matsusue_2011 | not_relevant | 2 | 3 | Paper examines RYR1/CPT2/VLCAD/CYP2D6 mutations in methamphetamine abusers but reports no fitted effect of any genotype on methamphetamine PK or PD parameters. |
| popPK | Medler_2015 | irrelevant | 0 | 0 | Paper is about calcium signaling mechanisms in taste cells with no ryanodine toxicokinetic parameters reported. |
| popPK | Meisheri_1991 | irrelevant | 1 | 1 | Ryanodine appears only as an experimental tool compound (10-100 µM) in an in vitro vascular study of pinacidil, with no toxicokinetic parameters for ryanodine. |
| PGx | Moore_2024 | not_relevant | 0 | 0 | Study of CRISPR genome editing of Ryr2 in CPVT mice; ryanodine is not administered as a drug and no PK/PD parameters are reported. |
| PGx | Moore_2025 | not_relevant | 4 | 3 | RYR2 mutation is the disease target, not a variant altering PK/PD parameters of the drug; EC50 values reflect compound potency, not genotype-dependent pharmacokinetic/pharmacodynamic effects. |
| popPK | Moreno_2018 | irrelevant | 0 | 0 | The paper reports only LC50 toxicity data for cyantraniliprole; ryanodine appears only in "ryanodine receptors" and no kinetic parameters are given. |
| popPK | Mukherjee_2016 | irrelevant | 0 | 0 | Ryanodine appears only as the ryanodine receptor (RyR) in a pancreatitis mechanism study; no toxicokinetic parameters of ryanodine are reported. |
| popPK | Mustaly-Kalimi_2022 | irrelevant | 0 | 0 | Ryanodine-related data are pharmacological (Ryanodex) effects on Ca2+/lysosomal function, not toxicokinetic parameters; no ADME kinetics reported. |
| popPK | Mustaly-Kalimi_2025 | irrelevant | 0 | 0 | Ryanodine appears only as the ryanodine receptor/Ryanodex pharmacology of calcium signaling; there are no toxicokinetic parameters (half-life, clearance, Vd, etc.) for ryanodine itself. |
| popPK | Mustard_2014 | irrelevant | 0 | 0 | Ryanodine appears only as ryanodine receptors in a caffeine review, with no kinetic parameters for ryanodine itself. |
| popPK | Nagasaka_2003 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological tool (1 µM) in a cardiac physiology study, with no kinetic parameters for ryanodine. |
| popPK | Narayanan_2012 | irrelevant | 0 | 0 | Review of IP3 receptors in smooth muscle; ryanodine appears only as a receptor label, with no toxicokinetic parameters. |
| popPK | Narita_1998 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological blocker of ryanodine receptors in a frog nerve terminal physiology study; no kinetic parameters of ryanodine itself are reported. |
| popPK | Noda_2020 | irrelevant | 1 | 5 | Ryanodine appears only as the ryanodine receptor (RYR1); EC50 values are for caffeine/4CmC calcium kinetics, not toxicokinetic parameters of the substance ryanodine. |
| PGx | Noda_2020 | not_relevant | 2 | 5 | Study examines RYR1 variant effects on calcium kinetics (caffeine/4CmC EC50), not a pharmacogenomic effect on ryanodine PK/PD parameters. |
| popPK | Obaid_2023 | irrelevant | 0 | 0 | Ryanodine is not the subject substance; RyR1 appears only as a gene marker in a cadmium nephropathy study with no kinetic parameters for ryanodine. |
| popPK | Ozawa_1999 | irrelevant | 0 | 0 | Ryanodine is used only as an experimental reagent to probe calcium release channels in vitro; no toxicokinetic parameters are reported. |
| popPK | Park_2018 | irrelevant | 0 | 0 | Ryanodine appears only as a descriptor of Ca2+ channels; no toxicokinetic parameters for ryanodine are reported. |
| PGx | Perez_2025 | not_relevant | 3 | 0 | Reports RYR1 variants associated with malignant hyperthermia susceptibility to isoflurane, but no pharmacogenomic effect on a PK or PD parameter of ryanodine is quantified. |
| popPK | Plotkin_2013 | irrelevant | 0 | 0 | Ryanodine appears only as the ryanodine receptor in a neurophysiology study of calcium release; no toxicokinetic parameters for ryanodine are reported. |
| popPK | Pohanka_2015 | irrelevant | 0 | 0 | Ryanodine appears only as the name of a receptor target (caffeine is the subject substance); no kinetic parameters for ryanodine itself are reported. |
| PGx | Ponsuksili_2019 | not_relevant | 1 | 3 | Study examines DNA methylation differences by RYR1 genotype in pigs; no drug PK/PD parameter for ryanodine is reported. |
| PGx | Priori_2001 | not_relevant | 0 | 0 | Paper identifies hRyR2 mutations causing CPVT; no drug (ryanodine) PK/PD parameter effects reported. |
| popPK | Qiao_2017 | irrelevant | 0 | 0 | Ryanodine appears only as a receptor antagonist/tool reagent in an in vitro propofol study; no toxicokinetic parameters for ryanodine are reported. |
| popPK | Ren_2023 | irrelevant | 0 | 0 | Ryanodine appears only as the receptor target (RyR) in insecticide design; no toxicokinetic parameters for ryanodine itself are reported. |
| popPK | Rojas_2007 | irrelevant | 0 | 0 | Ryanodine appears only pharmacologically via its receptor in a Ca2+ signaling study; no kinetic parameters for ryanodine are reported. |
| popPK | Román_2021 | irrelevant | 0 | 0 | Ryanodine is mentioned only as the target of the ryanodine receptor blocker dantrolene; no toxicokinetic parameters for ryanodine are reported anywhere in the paper. |
| PGx | Salas_2017 | not_relevant | 2 | 4 | Discusses RYR1 genotype affecting Ca2+ channel physiology and pork quality, not a pharmacokinetic/pharmacodynamic parameter of ryanodine itself. |
| popPK | Sanchez_2013 | irrelevant | 0 | 0 | Ryanodine is not the subject substance; the paper concerns cocaine binding to cardiac calsequestrin with no ryanodine kinetic parameters. |
| PGx | Santulli_2025 | not_relevant | 5 | 2 | Mentions RyR1 gain-of-function variants increasing vulnerability to statin myotoxicity, but reports only structural binding data with no fitted genotype effect on any PK/PD parameter. |
| popPK | Sasaki_2005 | irrelevant | 0 | 0 | Ryanodine is used only as a pharmacological tool on Ca2+ stores; no toxicokinetic parameters for ryanodine are reported. |
| PGx | Scheffler_2014 | not_relevant | 1 | 1 | Paper studies RyR1 mutation effects on muscle fiber size and mitochondrial metabolism in pigs, not pharmacokinetic or pharmacodynamic parameters of ryanodine as a drug. |
| PGx | Scheffler_2016 | not_relevant | 2 | 2 | RyR1 mutation affects glycogen metabolism, not ryanodine the drug's PK/PD parameters. |
| popPK | Schmidt_2023 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological tool (40 µM RyR inhibitor) in calcium-imaging experiments; no toxicokinetic parameters (half-life, clearance, rates, partitioning) for ryanodine are reported. |
| popPK | Scullin_2010 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological tool probing ryanodine-sensitive Ca2+ stores; no toxicokinetic parameter of ryanodine itself is reported. |
| popPK | Shang_2022 | irrelevant | 0 | 0 | Ryanodine appears only as "ryanodine receptor" (target background); no toxicokinetic parameters for ryanodine are reported, only insecticidal LC50 values for novel compounds. |
| popPK | Shieh_1983 | irrelevant | 0 | 0 | Ryanodine appears only as a pharmacological tool at a fixed concentration; no kinetic parameters for ryanodine are reported. |
| popPK | Siddhartha_2025 | irrelevant | 0 | 0 | Ryanodine appears only in "ryanodine receptor" (insecticide resistance study of chlorantraniliprole); no toxicokinetic parameters for ryanodine itself are reported. |
| popPK | Su_1987 | irrelevant | 1 | 2 | Pharmacodynamic effects of ryanodine on skinned rabbit muscle fibers in vitro; concentrations are experimental doses, not toxicokinetic parameters. |
| popPK | Todd_2024 | irrelevant | 0 | 0 | The kinetic parameters (Cmax, Tmax, AUC, half-life of S48168/ARM210) belong to the drug S48168, not to ryanodine itself, which appears only via the ryanodine receptor as the target. |
| PGx | Todd_2024 | not_relevant | 2 | 2 | The paper reports PK of S48168 (ARM210), not ryanodine, and does not relate RYR1 genotype to any PK/PD parameter. |
| popPK | Tran_2021 | irrelevant | 0 | 0 | Ryanodine appears only as ryanodine receptors involved in Ca2+ release; no toxicokinetic parameters for ryanodine itself. |
| PGx | Tímár_2006 | not_relevant | 0 | 0 | Ryanodine receptor appears only as a melanoma biomarker; no pharmacogenomic effect on PK/PD parameters is reported. |
| popPK | Uehara_1996 | irrelevant | 1 | 2 | Ryanodine is used only as a radioligand to probe receptor binding in vitro; the Kd/Khalf values describe arachidonic acid's effect on binding, not ryanodine's disposition (half-life, clearance, absorption, etc.). |
| popPK | Vera_2023 | irrelevant | 0 | 2 | The kinetic parameters (brain/blood dantrolene concentrations) belong to dantrolene, not ryanodine, which appears only as part of the RyR receptor name and the "Ryanodex" formulation brand. |
| popPK | Vera_2024 | irrelevant | 0 | 0 | The subject substance is dantrolene (Ryanodex brand name only); ryanodine appears solely within the formulation name "Ryanodex," with no kinetic parameters for ryanodine itself. |
| PGx | Wang_2020 | not_relevant | 1 | 1 | The paper studies RYR1 mutation effects on heat response and thermogenesis, not on pharmacokinetic or pharmacodynamic parameters of ryanodine or any drug. |
| popPK | Wang_2026 | irrelevant | 1 | 1 | The paper models ryanodine RECEPTOR gating kinetics in cardiac calcium oscillations, not toxicokinetic parameters of the substance ryanodine itself. |
| PGx | Watanabe_2013 | not_relevant | 0 | 0 | The paper reports flecainide's clinical efficacy in genotype-negative CPVT, with no ryanodine drug PK/PD parameters or pharmacogenomic effects measured. |
| popPK | Yaghoobi_2022 | irrelevant | 0 | 0 | Ryanodine (radiolabeled ryanodine) appears only as an analytical ligand/tool in receptor-binding assays; the study subject is PCB congeners, with no toxicokinetic parameters for ryanodine itself. |
| popPK | Yamazawa_2021 | irrelevant | 0 | 0 | The kinetic parameters (half-lives) concern dantrolene and the new drug Cpd1; ryanodine does not appear as a subject substance with any toxicokinetic parameters. |
| popPK | Yang_2014 | irrelevant | 0 | 0 | Ryanodine appears only as "ryanodine receptors" in a Ca²⁺ signaling study; no substance ryanodine kinetic data of any kind. |
| PGx | Yang_2019 | not_relevant | 3 | 2 | RYR1 variants affect MH susceptibility (disease response to triggers), not any PK/PD parameter of ryanodine itself. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | Ryanodine appears only as the receptor target; the paper reports insecticidal activity and docking of new diamide compounds, with no toxicokinetic parameters for ryanodine itself. |
| popPK | Yu_2022 | irrelevant | 0 | 0 | Ryanodine appears only as a receptor target name; the paper reports LC50 insecticidal potencies of novel diamides, not any toxicokinetic parameters for ryanodine. |
| popPK | Zeidler_2013 | irrelevant | 0 | 0 | Ryanodine appears only as the receptor (pharmacogenetics of MH susceptibility), not as a substance with any kinetic parameters. |
| PGx | Zhang_2019 | not_relevant | 1 | 3 | Ryanodine is a drug name only via RYR2 gene; study reports variants associated with feed conversion rate in sheep, not PK/PD parameters of the drug ryanodine. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | Ryanodine appears only as a tool/assay reagent ([3H]ryanodine binding to probe RyR function) for other substances like fusidic acid; no toxicokinetic parameters for ryanodine are reported. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | This is an Alzheimer's disease physiology study of ryanodine receptors in mice, with no toxicokinetic parameters for ryanodine. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper discusses the ryanodine receptor (RyR2) in cardiac calcium handling, not toxicokinetic parameters of ryanodine itself; no kinetic values are present. |
| PGx | van_2011 | not_relevant | 8 | 4 | Gene mutations (RYR2) define the disease (CPVT) but no pharmacogenomic effect of genotype on PK/PD parameters of flecainide or ryanodine is quantified. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bryanodine%5D&amp;body=Drug%3A%20ryanodine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ryanodine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
