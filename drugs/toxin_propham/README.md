<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Propham&quot;}]"></div>

# Propham

- **generic name:** Propham
- **T3DB:** [T3D1002](http://www.t3db.ca/toxins/T3D1002) · **PubChem:** [CID 24685](https://pubchem.ncbi.nlm.nih.gov/compound/24685)

## About

Propham is a carbamate pesticide. Carbamate pesticides are derived from carbamic acid and kill insects in a similar fashion as organophosphate insecticides. They are widely used in homes, gardens and agriculture. …

- **Category:** Pesticide, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal
- **Sources and uses:** Propham is widely used as an insecticide or pesticide in homes, gardens and agricultural applications. It is a synthetic compound.
- **Mechanism of toxicity:** Propham is a cholinesterase or acetylcholinesterase (AChE) inhibitor. Carbamates form unstable complexes with chlolinesterases by carbamoylation of the active sites of the enzymes. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1002">T3DB T3D1002</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 122-42-9</small></p>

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
| 2026-12-06 20:08 | 20:23 | 0/0/0 | 0/0/0 | 0/0/0 | 266,754/6,922 | einfracz / qwen3.8-27b | 29 | 1/28 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 62 matched, 61 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sabbioni_1990.pdf` | Sabbioni G et al., Biomonitoring of arylamines: hemoglobin…, Carcinogenesis (1990) | popPK | 5 | [10.1093/carcin/11.1.111](https://doi.org/10.1093/carcin/11.1.111) | [2295119](https://pubmed.ncbi.nlm.nih.gov/2295119) | The paper reports a Hemoglobin Binding Index (HBI) for propham in rats, which is a quantitative kinetic parameter reflecting the fraction of the dose that is metabolized and bound to hemoglobin, a standard metric for metabolic toxicokinetics. |

<sub>queue written 2026-12-06 20:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Assaf_2026 | irrelevant | 0 | 0 | The paper is a clinical study on biliary stone extraction procedures and contains no toxicokinetic parameters for propham. |
| popPK | Casas_2025 | irrelevant | 0 | 0 | The paper is a patent review focused on cannabis delivery systems and contains no data for propham. |
| popPK | Cincotta_2024 | irrelevant | 0 | 0 | The paper models the spread of multidrug-resistant organisms (specifically CRE) in healthcare facilities and does not mention or analyze the toxicokinetics of propham. |
| popPK | Clarke_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study on malaria interventions in schoolchildren in Mali and contains no data for propham. |
| popPK | Cortopassi_2022 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for the substance DAQ (a chloroquine analogue), not propham. |
| popPK | Cudjoe_2020 | irrelevant | 0 | 0 | The paper investigates the in vitro antimalarial activity of herbal plant extracts (Alchornea cordifolia, etc.) on Plasmodium falciparum and does not contain any data, parameters, or mention of the substance propham. |
| popPK | Ding_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for CJC-1134-PC, not propham. |
| popPK | Elserafy_2018 | irrelevant | 0 | 0 | The paper investigates the prevention of contrast-induced nephropathy using ischemic preconditioning and does not report any toxicokinetic parameters for propham. |
| popPK | Enabulele_2021 | irrelevant | 0 | 0 | The paper is a cross-sectional survey on risk perception of COVID-19 among healthcare workers and contains no toxicokinetic data for propham. |
| popPK | Eungel_2026 | irrelevant | 0 | 0 | The paper is a healthcare occupational safety study on sharps injury clearance and does not contain any toxicokinetic data or parameters for propham. |
| popPK | Ferrari_2006 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of indomethacin, prochlorperazine, and caffeine, with no mention or data for propham. |
| popPK | Geith_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ibuprofen, not propham. |
| popPK | Habibey_2008 | irrelevant | 0 | 0 | The paper studies morphine kinetics/toxicity in rats and does not mention propham. |
| popPK | Haselton_2010 | irrelevant | 0 | 0 | The paper focuses on insulin physiology and glucose homeostasis in Drosophila melanogaster and does not contain any data on propham toxicokinetics. |
| popPK | Hogan_2012 | irrelevant | 0 | 0 | The paper focuses on ischemic preconditioning of rat pancreata for organ preservation and does not mention propham or report any toxicokinetic parameters for it. |
| popPK | Huang_2011 | irrelevant | 0 | 0 | The paper focuses on the mechanism of cardioprotection via Parkin-mediated mitophagy and contains no data regarding the toxicokinetics of the fungicide propham. |
| popPK | Imano_2012 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for paclitaxel, not propham. |
| popPK | Kaur_2013 | irrelevant | 0 | 0 | The paper concerns the formulation and evaluation of nasal inserts for zolmitriptan and does not contain any toxicokinetic data or parameters for propham. |
| popPK | Khan_2022 | irrelevant | 0 | 0 | The paper is a review on protein corona engineering for nanoparticles and does not contain any toxicokinetic parameters for propham. |
| popPK | Krug_2004 | irrelevant | 0 | 0 | The paper focuses on immunology and viral recognition (MCMV) in mice and contains no toxicokinetic data for propham. |
| popPK | Kuroda_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for flunixin, not for propham. |
| popPK | Kuroda_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for betamethasone in horses, not propham. |
| popPK | Kuroda_2026_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for flunixin meglumine in horses, not for propham. |
| popPK | Leinwand_2016 | irrelevant | 0 | 0 | The paper is a review of a cancer treatment protocol and does not contain any toxicokinetic data for propham. |
| popPK | Livingston_2019 | irrelevant | 0 | 0 | The paper investigates the mechanism of ischemic preconditioning in kidney injury in mice and does not report any toxicokinetic parameters for propham. |
| popPK | Mahfoudh-Boussaid_2007 | irrelevant | 0 | 0 | The paper studies the effects of ischaemic preconditioning and vitamin C on rat kidneys and does not report any toxicokinetic parameters for propham. |
| popPK | Mahfoudh-Boussaid_2012 | irrelevant | 0 | 0 | The paper investigates renal ischemia-reperfusion injury in rats and contains no data regarding the substance propham. |
| popPK | Mayrovitz_2009 | irrelevant | 0 | 0 | The paper is a review on lymphedema treatment and does not mention propham or report any toxicokinetic parameters for it. |
| popPK | Meoli_2020 | irrelevant | 0 | 0 | The paper investigates biomarkers (ET-1, NT-pro-BNP, cAMP) in pulmonary hypertension patients and does not mention or measure propham. |
| popPK | Nsoh_2021 | irrelevant | 0 | 0 | The paper is a clinical study on HIV treatment adherence in Cameroon and contains no information regarding the pesticide propham or any toxicokinetic parameters. |
| popPK | Oringanje_2025 | irrelevant | 0 | 0 | The paper is a review of UV-C irradiation for SARS-CoV-2 surface decontamination and contains no toxicokinetic data for the fungicide propham. |
| popPK | Ou_2026 | irrelevant | 0 | 0 | The paper studies ischemic preconditioning in taekwondo athletes and reports lactate clearance kinetics, but contains no data for the substance propham. |
| popPK | Ou_2026_2 | irrelevant | 0 | 0 | The paper reports autonomic nervous system and exercise performance data in taekwondo athletes and contains no data on the substance propham. |
| popPK | Paradis-Deschênes_2020 | irrelevant | 0 | 0 | The paper investigates recovery strategies (ischemic preconditioning, active recovery, NMES) in athletes and contains no data regarding the toxicokinetics of propham. |
| popPK | Park_2009 | irrelevant | 0 | 0 | The paper investigates autophagy in a PC12 cell model regarding ischemic preconditioning and does not contain any toxicokinetic data for propham. |
| popPK | Potgieter_2007 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for tetracycline, not propham. |
| popPK | Prem_2023 | irrelevant | 0 | 0 | The paper studies high-fat diet and renal ischemia-reperfusion in rats and does not involve propham or any toxicokinetic parameters for propham. |
| popPK | Rajapandi_2019 | irrelevant | 0 | 0 | The paper investigates the effect of dihydroartemisinin on Plasmodium falciparum and does not contain any data or parameters for the subject substance propham. |
| popPK | Rind_2021 | irrelevant | 0 | 0 | The paper is a review of N-acetylcysteine (NAC) and does not contain toxicokinetic data for the subject substance propham. |
| popPK | Rosello_2022 | irrelevant | 0 | 0 | The paper models SARS-CoV-2 transmission dynamics and does not contain any data or kinetic parameters for the substance propham. |
| popPK | Sabbioni_1990 | relevant | 5 | 4 | The paper reports a Hemoglobin Binding Index (HBI) for propham in rats, which is a quantitative kinetic parameter reflecting the fraction of the dose that is metabolized and bound to hemoglobin, a standard metric for metabolic toxicokinetics. |
| popPK | Schenk_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for diazepam in horses, not propham. |
| popPK | Sharma_2026 | irrelevant | 0 | 0 | The paper is a review of patents for TGR5 and FXR agonists for diabetes and does not contain any data on the toxicokinetics of propham. |
| popPK | Shekh-Ahmad_2014 | irrelevant | 0 | 0 | The paper studies carbamate derivatives of valproic acid (EMC and IPC), not propham. |
| popPK | Strober_2019 | irrelevant | 0 | 0 | The paper is a clinical review on psoriasis treatment goals and does not contain any toxicokinetic data or parameters for propham. |
| popPK | Strober_2025 | irrelevant | 0 | 0 | The paper is a clinical efficacy study on risankizumab for psoriasis and contains no data on propham or any toxicokinetic parameters. |
| popPK | Tamura_2026 | irrelevant | 0 | 0 | The paper is a review of intraperitoneal chemotherapy for cancer (involving drugs like paclitaxel and carboplatin) and does not report toxicokinetic parameters for the fungicide propham. |
| popPK | Tangnararatchakit_1999 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of cyclophosphamide in children with lupus nephritis and does not report kinetic parameters for propham. |
| popPK | Tong_2019 | irrelevant | 0 | 0 | The paper focuses on malaria drug screening and does not mention propham or its toxicokinetics. |
| popPK | Toutain_2002 | irrelevant | 0 | 0 | The paper describes a general pharmacokinetic methodology for horses using published clearance data as an example, but does not report specific quantitative kinetic parameters for propham. |
| popPK | Tzelves_2026 | irrelevant | 0 | 0 | The paper is a review on intrarenal pressure monitoring devices in endourology and does not contain any toxicokinetic data or parameters for the substance propham. |
| popPK | Vyvey_2026 | irrelevant | 0 | 0 | The paper focuses on psoriasis outcomes and contains no data regarding the toxicokinetics of propham. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of oxaliplatin and resiquimod in mice, not propham. |
| popPK | Weiss_2006 | irrelevant | 0 | 0 | The paper describes plant bioassays for herbicide resistance and does not report toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for propham in humans or animals. |
| popPK | Wientjes_2023 | irrelevant | 0 | 0 | The paper investigates paclitaxel pharmacokinetics and protein binding in peritoneal ascites, and does not contain any data for propham. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of insulin delivered via deformable nanovesicles and does not contain any data for the substance propham. |
| popPK | Yu_2024_2 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of icariin, not propham. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper describes a machine vision method for measuring blade tip clearance in wind turbines and contains no data related to the substance propham. |
| popPK | Zilkah_1981 | irrelevant | 0 | 0 | The paper reports cytotoxic potency (ID50) in cell cultures, not toxicokinetic parameters such as half-life, clearance, or partition coefficients for propham. |
| popPK | Zona_2025 | irrelevant | 0 | 0 | The paper is a review of snake venom patents and does not mention propham or provide any toxicokinetic parameters for it. |
| popPK | Özçelik_2024 | irrelevant | 0 | 0 | The paper is an epidemiological cost-effectiveness analysis of SARS-CoV-2 infection prevention in healthcare settings and contains no data regarding propham. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropham%5D&amp;body=Drug%3A%20propham%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_propham%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
