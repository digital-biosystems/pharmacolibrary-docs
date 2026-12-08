<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fenthion&quot;}]"></div>

# Fenthion

- **generic name:** Fenthion
- **T3DB:** [T3D3503](http://www.t3db.ca/toxins/T3D3503) · **PubChem:** [CID 3346](https://pubchem.ncbi.nlm.nih.gov/compound/3346)
- **groups:** experimental, vet_approved

## About

Fenthion is an organophosphate used primarily as an insecticide and secondarily as an avicide and acaricide. It was used extensively preharvest on sugar cane, rice, field corn, beets, pome and stone fruit, citrus fruits, pistachio, cotton, olives, coffee, cocoa, vegetables, and vines. However, fenthion no longer has Food and Drug Administration approval because of an excess number of poisoning related deaths (occur mostly by ingestion). …

- **Category:** Pesticide, Food Toxin, Synthetic Toxin
- **Route of exposure:** oral (L1681
- **Sources and uses:** The general population is not likely to be exposed to large amounts of fenthion. Occupational exposure to fenthion occurs through dermal contact and inhalation of dust and sprays, especially to workers applying the compound as an insecticide. …
- **Mechanism of toxicity:** Fenthion is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Carcinogenicity:** Spraying and application of nonarsenical insecticides entail exposures that are probably carcinogenic to humans (Group 2A).
- **Acute toxicity:** LD50: 330 mg/kg (Dermal, Rat)
LD50: 190 to 615 mg/kg (Oral, Rat)
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3503">T3DB T3D3503</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 55-38-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:34761">ChEBI 34761</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="fish" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Nichols_2018_reference](drugs/toxin_fenthion/Fenthion_Nichols2018_reference.md) | — | 1-compartment (no model) | 0 | Nichols J et al., Reliability of In Vitro Methods Used to…, Toxicological sciences : an… (2018) | [10.1093/toxsci/kfy113](https://doi.org/10.1093/toxsci/kfy113) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">other organism</span> | [Sathyapalan_1990_larvae_mortality](drugs/toxin_fenthion/pd_Sathyapalan_1990_larvae_mortality.md) | larvae mortality ← fenthion · inhibition effect | — | Sathyapalan P et al., Laboratory evaluation of some larvicida…, The Journal of communicable… (1990) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 11:42 | 43:37 | 0/1/0 | 1/0/0 | 0/0/0 | 608,381/21,750 | einfracz / qwen3.8-27b | 50 | 3/42 | 50/0 | 0 |

## Coverage

- **PubMed hits:** 354 matched, 187 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `van_2006.pdf` | van der Merwe D et al., A physiologically based pharmacokinetic…, Toxicological sciences : an… (2006) | popPK | 8 | [10.1093/toxsci/kfj014](https://doi.org/10.1093/toxsci/kfj014) | [16221965](https://pubmed.ncbi.nlm.nih.gov/16221965) | The paper describes a PBPK model for fenthion dermal absorption in porcine skin, but specific optimized kinetic parameters (diffusivity, mass transfer factor) are only described as being optimized rather than listed numerically in the text. |
| `Takegami_2015.pdf` | Takegami S et al., Partitioning of organophosphorus pestic…, Spectrochimica acta. Part A… (2015) | popPK | 6 | [10.1016/j.saa.2015.02.061](https://doi.org/10.1016/j.saa.2015.02.061) | [25775945](https://pubmed.ncbi.nlm.nih.gov/25775945) | The paper reports in vitro liposome-water partition coefficients (Kp) for fenthion, but no specific numeric values are provided in the extracted evidence text. |
| `Li_2026.pdf` | Li SC et al., Azithromycin exposure-response relation…, The Journal of antimicrobia… (2026) | pd | 5 | [10.1093/jac/dkag363](https://doi.org/10.1093/jac/dkag363) | [43096862](https://www.ncbi.nlm.nih.gov/pubmed/43096862) | metadata signals extractable PD data (exposure-response) |
| `Carbonell_2000.pdf` | Carbonell G et al., Rapid and cost-effective multiparameter…, The Science of the total en… (2000) | pd | 4 | [10.1016/s0048-9697(99)00486-6](https://doi.org/10.1016/s0048-9697(99)00486-6) | [10803543](https://www.ncbi.nlm.nih.gov/pubmed/10803543) | metadata signals extractable PD data (EC50) |
| `Ramachandran_2000.pdf` | Ramachandran S et al., Glutathione S-transferase GSTP1 and cyc…, Pharmacogenetics (2000) | pgx | 8 | [10.1097/00008571-200008000-00008](https://doi.org/10.1097/00008571-200008000-00008) | [10975609](https://www.ncbi.nlm.nih.gov/pubmed/10975609) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Tzvetkov_2013.pdf` | Tzvetkov MV et al., Morphine is a substrate of the organic…, Biochemical pharmacology (2013) | pgx | 8 | [10.1016/j.bcp.2013.06.019](https://doi.org/10.1016/j.bcp.2013.06.019) | [23835420](https://www.ncbi.nlm.nih.gov/pubmed/23835420) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Leoni_2008.pdf` | Leoni C et al., The participation of human hepatic P450…, Toxicology and applied phar… (2008) | pgx | 7 | [10.1016/j.taap.2008.09.004](https://doi.org/10.1016/j.taap.2008.09.004) | [18845175](https://www.ncbi.nlm.nih.gov/pubmed/18845175) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Saadatmand_2012.pdf` | Saadatmand AR et al., The prototypic pharmacogenetic drug deb…, Biochemical pharmacology (2012) | pgx | 5 | [10.1016/j.bcp.2012.01.032](https://doi.org/10.1016/j.bcp.2012.01.032) | [22342776](https://www.ncbi.nlm.nih.gov/pubmed/22342776) | metadata signals extractable PGX data (CYP2D6) |
| `Zhang_2019.pdf` | Zhang Y et al., Screening for CYP3A4 inhibition and ind…, Phytomedicine : internation… (2019) | pgx | 5 | [10.1016/j.phymed.2019.152915](https://doi.org/10.1016/j.phymed.2019.152915) | [30981185](https://www.ncbi.nlm.nih.gov/pubmed/30981185) | metadata signals extractable PGX data (CYP3A4) |

<sub>queue written 2026-12-06 11:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amireddy_2023 | irrelevant | 0 | 0 | The paper focuses on the mitochondrial and autophagy mechanisms of nitazoxanide in a Parkinson's disease model and does not study fenthion or report any toxicokinetic parameters for it. |
| popPK | Ansari_2004 | irrelevant | 0 | 0 | The paper evaluates the efficacy of pirimiphos-methyl as a mosquito larvicide, mentioning fenthion only as a comparator context without providing any kinetic parameters for fenthion. |
| PGx | Badolo_2011 | not_relevant | 0 | 0 | The paper studies the effect of cryopreservation on transporter activity in hepatocytes using model substrates (E2-17βG and MPP+), not fenthion, and does not report on genetic variants. |
| popPK | Bai_2025 | irrelevant | 0 | 0 | The paper investigates the role of TRPV4 in alpha-synuclein clearance in Parkinson's disease models and does not contain any data regarding fenthion toxicokinetics. |
| PGx | Bajpai_2013 | not_relevant | 0 | 0 | The paper investigates MPTP metabolism and toxicity, not fenthion. |
| popPK | Bansal_2004 | irrelevant | 0 | 0 | The paper reports LC50 toxicity values for insecticides in mosquito larvae, which are acute toxicity endpoints, not toxicokinetic parameters (such as half-life, clearance, or partition coefficients). |
| popPK | Bansal_2007 | irrelevant | 0 | 0 | The paper reports LC50/LC90 bioassay data for mosquito larvae, which are toxicity endpoints and not toxicokinetic parameters. |
| PGx | Buratti_2006 | not_relevant | 1 | 0 | The paper compares catalytic efficiency of different CYP3A isoforms (CYP3A4, CYP3A5, CYP3A7) rather than genetic variants (genotypes) in a population, and does not report PK/PD parameters for fenthion specifically. |
| PGx | Burckhardt_2016 | not_relevant | 0 | 0 | The paper discusses dantrolene transporters, not fenthion. |
| popPK | Cai_2009 | irrelevant | 0 | 0 | The paper investigates the cellular mechanism of autophagy impairment by MPP+ and does not contain any toxicokinetic data for fenthion. |
| popPK | Chan_1993 | irrelevant | 0 | 0 | The paper investigates the effects of MPTP and 2-deoxyglucose on mouse brain ATP levels and does not contain any data for fenthion. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of Echinacoside in a Parkinson's disease model and does not report any toxicokinetic parameters for fenthion. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | The paper investigates Mycoplasma pneumoniae RNA clearance in children and contains no data on fenthion. |
| PGx | Cheropkina_2023 | not_relevant | 0 | 0 | The paper investigates the in vitro bioelectrochemical metabolism of fenthion and phorate using immobilized enzymes but does not report any pharmacogenomic effects or gene variants on pharmacokinetic/pharmacodynamic parameters. |
| popPK | Costa_2022 | irrelevant | 0 | 0 | The paper investigates estrogen-mediated tau clearance in a cell model and does not mention fenthion or its toxicokinetics. |
| PGx | Dai_2019 | not_relevant | 0 | 0 | The paper focuses on respiratory microbial gene catalogues in pneumonia, not pharmacogenomics of fenthion. |
| PGx | Denton_1987 | not_relevant | 0 | 0 | The paper discusses MPTP neurotoxicity in PC12 cells, not fenthion pharmacogenomics. |
| PGx | Dong_2026 | not_relevant | 0 | 0 | The paper investigates in vitro bioelectrochemical metabolism of fenthion by FMO3 and CYP2C19 without analyzing any human genotypes or pharmacogenomic effects on PK/PD parameters. |
| popPK | Esteves_2014 | irrelevant | 0 | 0 | The paper concerns Parkinson's disease and microtubule dynamics, and contains no data for fenthion. |
| popPK | Esteves_2018 | irrelevant | 0 | 0 | The paper studies Parkinson's disease mechanisms using MPTP/MPP+ and contains no kinetic data for fenthion. |
| PGx | Fang_2012 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics/metabolism of haloperidol, not fenthion. |
| PGx | Fernandez-Abascal_2018 | not_relevant | 0 | 0 | The paper studies CYP enzyme induction by beta-naphtoflavone and ethanol, not the pharmacokinetics or pharmacodynamics of fenthion. |
| PGx | Galetti_2015 | not_relevant | 0 | 0 | The paper focuses on gefitinib and ABCG2 transporters, with no mention of fenthion. |
| popPK | Ganguly_1994 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Gao_2015 | irrelevant | 0 | 0 | The paper concerns mitophagy in Parkinson's disease and contains no toxicokinetic data for fenthion. |
| PGx | Gong_2025 | not_relevant | 0 | 0 | The paper studies NCLB resistance in maize and does not involve the drug fenthion or human pharmacogenomics. |
| popPK | Guo_2021 | irrelevant | 0 | 0 | The paper is a general review on pulmonary drug delivery strategies and does not contain any quantitative toxicokinetic data for fenthion. |
| PGx | Haberkorn_2021 | not_relevant | 0 | 0 | The paper is a review on OCT1 cell models and does not mention fenthion. |
| popPK | Han_2021 | irrelevant | 0 | 0 | The paper is a clinical study on the treatment of Mycoplasma pneumoniae pneumonia in children and does not mention fenthion or report any kinetic parameters for it. |
| popPK | Hannan_2020 | irrelevant | 0 | 0 | The paper is a review on the neuroprotective properties of marine algae and their metabolites, with no mention or kinetic data for fenthion. |
| popPK | Hardiansyah_2016 | irrelevant | 0 | 0 | The paper focuses on radionuclide therapy for neuroendocrine tumors and does not contain data for fenthion. |
| popPK | Harik_1987 | irrelevant | 0 | 0 | The paper studies MPTP (a dopamine neurotoxin) in rats, not fenthion (an organophosphate insecticide). |
| popPK | Hartmann_2015 | irrelevant | 0 | 0 | The paper focuses on phthalate exposure and does not report any data or parameters for fenthion. |
| PGx | Herraiz_2006 | not_relevant | 0 | 0 | The paper focuses on the metabolism of MPTP and its analogs, not the pharmacokinetics or pharmacodynamics of fenthion. |
| popPK | Hill_2011 | irrelevant | 0 | 0 | The paper investigates the inhibition of uptake(2) transport by corticosteroids and contains no data for fenthion. |
| PGx | Huda_2020 | not_relevant | 0 | 0 | The paper investigates the genetic architecture of Cystatin C in mice and does not mention fenthion or its pharmacokinetics/pharmacodynamics. |
| popPK | Irwin_1987 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of MPTP, not fenthion, which is not mentioned or studied as a subject substance. |
| popPK | Jaiyen_2016 | irrelevant | 0 | 0 | The paper investigates the interaction of green tea catechins with rat Oct2 transporters and does not contain any data or mention of fenthion. |
| popPK | Jiang_2021 | irrelevant | 0 | 0 | The paper investigates the mechanism of melatonin's protective effect on mouse granulosa cells regarding mitophagy and does not contain any toxicokinetic parameters for fenthion. |
| PGx | Kalgutkar_2003 | not_relevant | 0 | 0 | The paper examines lipophilicity and CYP2D6 inhibition/substrate properties of unrelated tetrahydropyridine analogs, with no mention of the drug fenthion or pharmacogenomic effects on its PK/PD. |
| popPK | Kataura_2021 | irrelevant | 0 | 0 | The paper studies autophagy mechanisms and protein aggregate clearance in cell lines, containing no toxicokinetic parameters for fenthion. |
| PGx | Kim_2020 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of AB-FUBINACA on human drug-metabolizing enzymes and transporters, not the effect of gene variants or genotypes on the pharmacokinetics or pharmacodynamics of fenthion. |
| popPK | Kuo_2023 | irrelevant | 0 | 0 | The paper studies the immunological effects of mangosteen peel extract on prawns and contains no data related to fenthion or its toxicokinetics. |
| popPK | Langston_1987 | irrelevant | 0 | 0 | The paper studies MPTP and MPP+ in mice and does not report any kinetic parameters for fenthion. |
| PGx | Larsen_2023 | not_relevant | 0 | 0 | The study investigates in vitro inhibition of bovine liver enzymes by fenthion and other acaricides, but it does not report any pharmacogenomic effects (gene variants) on PK or PD parameters in a clinical or human context. |
| popPK | Lee_2009 | irrelevant | 0 | 0 | The paper is a review on organic cation transporters and ethidium, with no mention of fenthion or its toxicokinetic parameters. |
| PGx | Leoni_2008 | not_relevant | 0 | 0 | The study characterizes the biotransformation of fenthion by various enzyme isoforms (CYPs, FMOs, AO) in vitro but does not report any genetic variants, genotypes, or polymorphisms affecting pharmacokinetic or pharmacodynamic parameters. |
| popPK | Les_2022 | irrelevant | 0 | 0 | The paper is a clinical trial on methylprednisolone for COVID-19 and contains no data or parameters for fenthion. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of azithromycin in children with Mycoplasma pneumoniae pneumonia and contains no data regarding fenthion. |
| popPK | Liang_1989 | irrelevant | 0 | 0 | The paper investigates interleukin-2 distribution in MPP+ lesioned rat brains and does not report any kinetic parameters for fenthion. |
| popPK | Liang_2015 | irrelevant | 0 | 0 | The paper focuses on metformin transport kinetics and does not mention fenthion or report any parameters for it. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper focuses on a nanoscavenger for alpha-synuclein in Parkinson's disease and contains no data regarding fenthion or its toxicokinetics. |
| PGx | Liu_2022 | not_relevant | 0 | 0 | The paper focuses on SLC1A5_var in Parkinson's disease and does not mention fenthion or its pharmacokinetics/pharmacodynamics. |
| popPK | Liu_2022_2 | irrelevant | 0 | 0 | The paper investigates proteomic biomarkers for Mycoplasma pneumoniae pneumonia in humans and does not contain any data regarding fenthion. |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper studies the metabolism of pectolinarigenin, not fenthion, and does not report pharmacogenomic effects on fenthion. |
| popPK | Liu_2025_2 | irrelevant | 0 | 0 | The paper investigates TMEM106B and autophagy in Parkinson's disease models and does not contain any kinetic parameters for fenthion. |
| popPK | Luan_2025 | irrelevant | 0 | 0 | The paper investigates the effect of Bushen Huoxue Granule on alpha-synuclein clearance in PC12 cells and does not involve fenthion or any toxicokinetic parameters for fenthion. |
| PGx | Mandíková_2013 | not_relevant | 0 | 0 | The paper discusses transporter interactions for antiviral agents, not fenthion or any pharmacogenomic effects. |
| popPK | Manjarrés-López_2023 | irrelevant | 0 | 0 | The paper is an analytical method development study for extracting contaminants from aquatic species, and fenthion is listed only as one of many detected analytes with no toxicokinetic parameters reported. |
| PGx | Mann_2010 | not_relevant | 0 | 0 | The study focuses on the neuroprotective role of CYP2D6 against MPP+ toxicity and does not involve the pesticide fenthion. |
| PGx | Matoh_2003 | not_relevant | 0 | 0 | The paper studies MPP+ and MPTP, not fenthion. |
| PGx | Matthaei_2016 | not_relevant | 0 | 0 | The paper discusses sumatriptan pharmacokinetics, not fenthion. |
| popPK | Mehta_2019 | irrelevant | 0 | 0 | The paper discusses mechanisms of oxidative stress and proteinopathy in Parkinson's disease and does not report any toxicokinetic parameters for fenthion. |
| popPK | Mittermeier_2016 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for phthalate metabolites (MEHP and MnBP), not fenthion. |
| PGx | Napit_2019 | not_relevant | 0 | 0 | The paper studies estrogen receptor subtypes and neural glucose metabolism in rats, unrelated to the pharmacokinetics/pharmacodynamics of fenthion. |
| popPK | Popov_2016 | irrelevant | 0 | 0 | The paper focuses on the pulmonary delivery of fluticasone propionate, and fenthion is not mentioned in the provided evidence. |
| popPK | Prasertsuksri_2023 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of andrographolide in SH-SY5Y cells exposed to MPP+, and contains no data or parameters for fenthion. |
| popPK | Rahman_2021 | irrelevant | 0 | 0 | The paper focuses on molecular docking of antiviral drugs against SARS-CoV-2 proteins and does not contain any toxicokinetic parameters for fenthion. |
| PGx | Ramachandran_2000 | not_relevant | 0 | 0 | The study focuses on the association between GSTP1/CCND1 genotypes and basal cell carcinoma tumor numbers, with no mention of fenthion or its pharmacokinetics/pharmacodynamics. |
| PGx | Ramachandran_2001 | not_relevant | 0 | 0 | The paper investigates genetic associations with basal cell carcinoma phenotypes, not pharmacogenomic effects on fenthion pharmacokinetics or pharmacodynamics. |
| PGx | Ramachandran_2001_2 | not_relevant | 0 | 0 | The paper discusses genetic associations with basal cell carcinoma phenotypes, not pharmacokinetics or pharmacodynamics of fenthion. |
| popPK | Riachi_1988 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of MPTP (a pyridine toxin), not fenthion. |
| popPK | Riachi_1989 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of MPTP and butanol, not fenthion. |
| popPK | Romane_2025 | irrelevant | 0 | 0 | The paper focuses on the structural basis of the human MATE1 transporter using metformin, MPP, and cimetidine as substrates; fenthion is not mentioned or tested. |
| PGx | Rusiecka_2024 | not_relevant | 0 | 0 | The paper studies imatinib conjugates in cell culture, not fenthion, and does not report pharmacogenomic effects. |
| PGx | Saadatmand_2012 | not_relevant | 0 | 0 | The paper focuses on debrisoquine and OCT1, not fenthion. |
| popPK | Sahin_2020 | irrelevant | 1 | 0 | The paper reports environmental degradation half-lives in sediments, which are environmental fate parameters rather than toxicokinetic parameters in a biological subject. |
| popPK | Saito_2021 | irrelevant | 0 | 0 | The paper investigates MATE1 transporter inhibitors and does not contain any data for fenthion. |
| popPK | Sakata_2010 | irrelevant | 0 | 0 | The paper focuses on human OCT3 transporter variants and uses histamine and MPP+ as substrates, with no mention of fenthion toxicokinetics. |
| PGx | Sakata_2010 | not_relevant | 0 | 0 | The paper studies OCT3 polymorphisms using histamine and MPP+ probes and does not involve fenthion or any specific fenthion PK/PD parameters. |
| popPK | Santiago_2000 | irrelevant | 0 | 0 | The paper studies the neurotoxic relationship between dopamine and iron in striatal terminals and does not contain any toxicokinetic parameters for fenthion. |
| popPK | Schopf_2014 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for loteprednol etabonate, not fenthion. |
| popPK | Schömig_2006 | irrelevant | 0 | 0 | The paper is a review on monoamine and organic cation transporters and does not report any kinetic parameters for fenthion. |
| popPK | Severance_2017 | irrelevant | 0 | 0 | The paper investigates OCT2 transport kinetics for unrelated substrates (e.g., MPP, cimetidine, metformin) and does not report any toxicokinetic parameters for fenthion. |
| popPK | Shi_2011 | irrelevant | 0 | 0 | The paper focuses on immunology (thymopoietic response) in mice infected with Pneumocystis and contains no data or parameters related to fenthion. |
| PGx | Shi_2024 | not_relevant | 0 | 0 | The paper investigates the genetics of oil content in maize and does not mention fenthion or any pharmacogenomic effects. |
| PGx | Shu_2003 | not_relevant | 0 | 0 | The paper describes in vitro functional characterization of OCT1 variants using Xenopus oocytes and does not report in vivo PK/PD data for fenthion. |
| popPK | Silva_2014 | irrelevant | 0 | 0 | The paper discusses pharmacokinetic/pharmacodynamic modeling of neuromuscular blockade and hypnosis without mention of fenthion or any specific toxicokinetic parameters for it. |
| PGx | Singh_2009 | not_relevant | 0 | 0 | The paper discusses the modulation of CYP2D22 expression by MPTP and nicotine in the context of Parkinson's disease, not a genetic variant's effect on fenthion PK/PD. |
| PGx | Singh_2009_2 | not_relevant | 0 | 0 | The paper focuses on caffeine and MPTP in a Parkinson's disease model and does not involve fenthion or pharmacogenomics. |
| popPK | Singh_2020 | irrelevant | 0 | 0 | The paper is a review of acacetin, a flavone, and contains no data or parameters for fenthion. |
| popPK | Stjernholm_1975 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for methylprednisolone, with no mention of fenthion. |
| popPK | Su_2025 | irrelevant | 0 | 0 | The paper studies the neuroprotective mechanisms of rhapontigenin in a Parkinson's disease model and does not mention fenthion or provide any toxicokinetic parameters for it. |
| popPK | Suwansukho_2026 | irrelevant | 0 | 0 | The paper investigates the neuroprotective and antioxidant properties of honokiol and magnolol, not fenthion. |
| popPK | Takegami_2015 | irrelevant | 6 | 0 | The paper reports in vitro liposome-water partition coefficients (Kp) for fenthion, but no specific numeric values are provided in the extracted evidence text. |
| popPK | Takeuchi_2012 | irrelevant | 0 | 0 | The study reports LD50 values (toxicity) for stink bugs, not quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for fenthion. |
| popPK | Taskin_2017 | irrelevant | 0 | 0 | The paper investigates mitochondrial protease Ste23 in yeast and contains no data regarding the toxicokinetics of fenthion. |
| PGx | Tu_2014 | not_relevant | 0 | 0 | The paper investigates the pharmacology of retrorsine, not fenthion, and does not discuss fenthion's PK/PD. |
| PGx | Tzvetkov_2013 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for morphine/codeine, not fenthion. |
| PGx | Uehara_2015 | not_relevant | 0 | 0 | The paper discusses the metabolism of MPTP, not fenthion. |
| popPK | Wallner_2016 | irrelevant | 0 | 0 | The paper investigates phthalate metabolites in human urine and contains no data, kinetic parameters, or mention of fenthion. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The paper is an immunological study of Mycoplasma pneumoniae pneumonia and contains no data, parameters, or mention of fenthion. |
| popPK | Wang_2021_2 | irrelevant | 0 | 0 | The paper focuses on sigma-1 receptor and mitophagy in Parkinson's disease models and contains no data regarding fenthion toxicokinetics. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of ferruginol in Parkinson's disease models and does not mention fenthion or any toxicokinetic parameters. |
| popPK | Wang_2022_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Ginkgolide B (GB) and its nanoparticles, not fenthion. |
| PGx | Wen_2014 | not_relevant | 0 | 0 | The paper studies the effect of Hepatitis B virus genotypes on the efficacy of Adefovir Dipivoxil, not fenthion. |
| popPK | Wenge_2011 | irrelevant | 0 | 0 | The paper investigates the transport kinetics of oxybutynin and trospium, not fenthion. |
| popPK | Wongwan_2020 | irrelevant | 0 | 0 | The paper investigates FXR regulation of organic cation transport (using MPP+ as a model substrate) in renal cells and does not report any kinetic parameters for fenthion. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper investigates the neuroprotective effects of Artemisia argyi in a Parkinson's disease model and does not contain any toxicokinetic data for fenthion. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper investigates mechanisms in Parkinson's disease using SN4741 cells and MPP+ and does not involve the toxicokinetics of fenthion. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for azithromycin, not fenthion, and contains no data for the target substance. |
| popPK | Xiang_2026 | irrelevant | 0 | 0 | The paper is a review on the immunopathogenesis of Mycoplasma pneumoniae pneumonia and does not contain any kinetic data for fenthion. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of sulforaphane in Parkinson's disease models and does not contain any data regarding fenthion. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of resveratrol (RES), not fenthion. |
| popPK | Xu_2013 | irrelevant | 0 | 0 | The paper describes a method for producing biodegradable nanoparticles for drug delivery and does not contain any toxicokinetic parameters for fenthion. |
| popPK | Xu_2014 | irrelevant | 1 | 0 | While the paper states that the metabolism of fenthion was traced, it is a methodology study on in vivo SPME techniques and does not report specific quantitative toxicokinetic parameters (half-life, rate constants, etc.) in the provided text. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The paper focuses on the mechanism of miR-29a in a Parkinson's disease cellular model using MPP+ and contains no mention of fenthion or its toxicokinetic parameters. |
| popPK | Yavuz_2008 | irrelevant | 0 | 0 | The study measures the clearance of the imaging agent Tc-99m DTPA, not the kinetic parameters of fenthion itself. |
| PGx | Ye_2018 | not_relevant | 0 | 0 | The paper discusses vitamin D and genistein, not fenthion. |
| popPK | Yin_2016 | irrelevant | 0 | 0 | The paper is a review of renal drug transporters and does not mention fenthion or report any kinetic parameters for it. |
| PGx | Yin_2016 | not_relevant | 0 | 0 | The paper is a review on renal drug transporters and drug-drug interactions, with no mention of fenthion or pharmacogenomic effects. |
| popPK | Yoo_2023 | irrelevant | 0 | 0 | The paper studies the neurotoxic effects of MPP+ (1-methyl-4-phenylpyridinium) on cells and contains no data or parameters for fenthion. |
| popPK | Yuan_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEGylated solid lipid nanoparticles as a delivery vehicle and does not report toxicokinetic parameters for fenthion. |
| popPK | Zhang_1997 | irrelevant | 0 | 0 | The paper focuses on the cloning and characterization of a human liver organic cation transporter (hOCT1) using MPP+ as a probe; fenthion is not mentioned or studied. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper studies estradiol-17β regulation of insulin-like growth factors in a fish species and does not mention fenthion. |
| PGx | Zhang_2019_2 | not_relevant | 0 | 0 | The paper focuses on botanical-drug interactions involving CYP3A4 and does not mention fenthion or specific pharmacogenomic effects on its PK/PD. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a review on targeting autophagy in Parkinson's disease and does not mention fenthion or report any toxicokinetic parameters for it. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper reports transporter kinetics for MATE1 and OCT2 using substrates like metformin and atenolol, and does not mention or test fenthion. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the traditional Chinese medicine formula Congrong Shujing Granules (specifically its components echinacoside, paeoniflorin, etc.), not for the pesticide fenthion. |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper investigates the genetic determinants of plasma procalcitonin levels and is unrelated to the pharmacokinetics or pharmacodynamics of fenthion. |
| popPK | Zhong_2026 | irrelevant | 0 | 0 | The paper studies pramipexole in an in vitro BBB-brain organ-on-chip model and does not mention fenthion or report any kinetic parameters for it. |
| popPK | Zhou_2020 | irrelevant | 0 | 0 | The paper focuses on Parkinson's disease mechanisms involving miR-103a-3p and Parkin, with no mention of fenthion or its toxicokinetics. |
| popPK | Zhu_2022 | irrelevant | 0 | 0 | The paper investigates Parkinson's disease mechanisms using MPP+ and does not mention or provide data for fenthion. |
| popPK | Zuddas_1989 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of MPTP/MPP+ in mice, not fenthion. |
| popPK | van_2006 | relevant | 8 | 4 | The paper describes a PBPK model for fenthion dermal absorption in porcine skin, but specific optimized kinetic parameters (diffusivity, mass transfer factor) are only described as being optimized rather than listed numerically in the text. |
| PGx | von_2005 | not_relevant | 0 | 0 | The paper investigates genetic associations with blood pressure in the context of insulin, not the pharmacokinetics or pharmacodynamics of the drug fenthion. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfenthion%5D&amp;body=Drug%3A%20fenthion%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fenthion%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 11:35 UTC</sub>
