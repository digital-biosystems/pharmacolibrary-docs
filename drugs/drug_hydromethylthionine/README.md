<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;hydromethylthionine&quot;}]"></div>

# hydromethylthionine

- **generic name:** hydromethylthionine
- **ATC codes:** `N06DX07`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

Hydromethylthionine is an anti-dementia drug used to treat nervous system conditions. Its specific usage patterns and approval status are not detailed in the provided facts.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| hydromethylthionine | parent | 285.409 | C16H19N3S | PubChem | [164695](https://pubchem.ncbi.nlm.nih.gov/compound/164695) | VanMaanen_2024_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [VanMaanen_2024_PAGE_reference](drugs/drug_hydromethylthionine/Hydromethylthionine_VanMaanen2024_reference.md) | — | 1-compartment (no model) | 2 | Eline van Maanen et al., Time-dependent pharmacokinetics of hydr…, PAGE (2024) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Schelter_2019_ADAS_cog11](drugs/drug_hydromethylthionine/pd_Schelter_2019_ADAS_cog11.md) | Alzheimer’s Disease Assessment Scale–cognitive subscale, 11-item version ← hydromethylthionine · direct sigmoid Emax (Hill) effect | — | Schelter BO et al., Concentration-Dependent Activity of Hyd…, Journal of Alzheimer's dise… (2019) | [10.3233/JAD-190772](https://doi.org/10.3233/JAD-190772) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Schelter_2019_ADAS_cog11_2](drugs/drug_hydromethylthionine/pd_Schelter_2019_ADAS_cog11_2.md) | Alzheimer’s Disease Assessment Scale–cognitive subscale, 11-item version ← hydromethylthionine · direct sigmoid Emax (Hill) effect | — | Schelter BO et al., Concentration-Dependent Activity of Hyd…, Journal of Alzheimer's dise… (2019) | [10.3233/JAD-190772](https://doi.org/10.3233/JAD-190772) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Schelter_2019_WBV](drugs/drug_hydromethylthionine/pd_Schelter_2019_WBV.md) | whole brain volume ← hydromethylthionine · direct sigmoid Emax (Hill) effect | — | Schelter BO et al., Concentration-Dependent Activity of Hyd…, Journal of Alzheimer's dise… (2019) | [10.3233/JAD-190772](https://doi.org/10.3233/JAD-190772) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:21 | 0:56 | 1/0/0 | 3/0/0 | 0/0/0 | 24,918/6,334 | einfracz / qwen3.8-27b | 15 | 1/14 | 15/0 | 0 |

## Coverage

- **PubMed hits:** 193 matched, 55 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `VanMaanen_2024_PAGE.pdf` | Eline van Maanen et al., Time-dependent pharmacokinetics of hydr…, PAGE (2024) | popPK | 10 |  |  | The paper presents a population PK model for hydromethylthionine in humans with reported typical clearance values, although specific volumes and intercompartmental clearances are not explicitly listed in the abstract. |

<sub>queue written 2026-12-07 06:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aeschlimann_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ifosfamide and its metabolites, with methylene blue (not hydromethylthionine) used as a neuroprotective co-mediator. |
| popPK | Anh_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of artesunate and amodiaquine, with methylene blue (hydromethylthionine) acting as a co-administered agent to assess interaction, not as the subject drug. |
| popPK | Bateman_2016 | irrelevant | 0 | 0 | The paper is a conference abstract collection focused on sepsis, biomarkers, and critical care, with no mention of hydromethylthionine or pharmacokinetic studies. |
| popPK | Birkenhäger-Frenkel_1989 | irrelevant | 0 | 0 | The study focuses on the effects of 1 alpha-hydroxyvitamin D3 on renal bone disease, and "thionine" is mentioned only in the context of histological staining (bone staining), not as the pharmacokinetic subject drug. |
| popPK | Borjas_2024 | irrelevant | 0 | 0 | The paper focuses on Indocyanine Green (ICG), not hydromethylthionine, and reports no PK parameters for hydromethylthionine. |
| popPK | Burrows_1984 | relevant | 8 | 3 | The study reports the elimination rate constant for methylene blue (synonym for hydromethylthionine) in sheep, but clearance and volume values are not present in the provided text. |
| popPK | Carter_1981 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects of vasoactive intestinal polypeptide in goats, not the pharmacokinetics of hydromethylthionine. |
| popPK | Choi_2015 | irrelevant | 0 | 0 | The paper is a review of photodynamic therapy for psoriasis using agents like ALA and hypericin, with no mention of hydromethylthionine or pharmacokinetic parameters. |
| popPK | Elliott_2017 | irrelevant | 0 | 0 | The paper is a systematic review of intraosseous administration of various antidotes (e.g., atropine, methylene blue) and does not report pharmacokinetic parameters for hydromethylthionine (methylene blue), which is only mentioned as a clinical case report outcome rather than a subject of PK modeling. |
| popPK | Elmati_2025 | irrelevant | 1 | 1 | The paper is a narrative review of methylene blue (not hydromethylthionine) in critical care, mentioning only a general half-life value for methylene blue without specific population PK parameters for the target drug. |
| popPK | Hashweh_2020 | irrelevant | 2 | 0 | The paper is a review covering pharmacokinetics but provides no original quantitative parameter values (CL, V, etc.) for hydromethylthionine in the extracted evidence. |
| popPK | Hill_2016 | irrelevant | 0 | 0 | The paper is a review on image-guided surgery using fluorescent nanoparticles and does not report quantitative pharmacokinetic parameters for hydromethylthionine. |
| popPK | Kotani_2025 | irrelevant | 0 | 0 | The paper is a review on the haemodynamic management of septic shock and does not contain any pharmacokinetic data for hydromethylthionine (or methylene blue as a PK subject). |
| popPK | Kozaki_1981 | irrelevant | 0 | 0 | The provided evidence contains no pharmacokinetic data or text regarding hydromethylthionine. |
| popPK | Kubes_1993 | irrelevant | 0 | 0 | The paper focuses on nitric oxide and cGMP regulation of microvascular permeability in cats and does not report pharmacokinetic parameters for hydromethylthionine. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on nanoparticle formulation and mechanism, reporting no quantitative pharmacokinetic parameters (CL, V, etc.) for hydromethylthionine. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study uses methylene blue (a distinct compound) as a model drug to validate a detection method, not hydromethylthionine as the subject drug. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper is a materials science study on drug delivery microcarriers using methylene blue (not hydromethylthionine) as a model drug, and does not report pharmacokinetic parameters. |
| popPK | Lv_2025 | irrelevant | 1 | 1 | The study focuses on methylene blue (MB), not hydromethylthionine, and only reports relative AUC ratios for a nanoparticle formulation without specific disposition parameters for the target drug. |
| popPK | Mao_2020 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on peroxisomal function in progeria cells using methylene blue (not hydromethylthionine) and contains no pharmacokinetic parameters. |
| popPK | Marín_2024 | irrelevant | 0 | 0 | The paper is a study on the mechanism of dye penetration into parasites (Strongyloides) and does not report pharmacokinetic parameters for hydromethylthionine. |
| popPK | Milani_1992 | irrelevant | 0 | 0 | The study investigates ascites dynamics using methylene blue as a diagnostic dye, not the pharmacokinetics of hydromethylthionine as a therapeutic drug. |
| popPK | Milani_1994 | irrelevant | 0 | 0 | The study investigates intraabdominal pressure and ascites turnover in cirrhosis using methylene blue as a tracer, and does not report pharmacokinetic parameters for hydromethylthionine. |
| popPK | Milani_1995 | irrelevant | 0 | 0 | The study investigates the effects of frusemide on ascites dynamics using methylene blue as a tracer, not the pharmacokinetics of hydromethylthionine. |
| popPK | Neef_1975 | irrelevant | 0 | 0 | The study focuses on myocardial blood flow and infarction borders in dogs using hydrogen clearance and dye marking (disulphine/methylene blue), and does not report pharmacokinetic parameters for hydromethylthionine. |
| popPK | ONeil_2019 | irrelevant | 0 | 0 | The study is a qualitative visualization of laryngeal mucociliary clearance using methylene blue as a dye tracer, and does not report any pharmacokinetic parameters for hydromethylthionine. |
| popPK | Park_2025 | irrelevant | 1 | 1 | The study reports pharmacokinetics for Methylene Blue (MB), not hydromethylthionine. |
| popPK | Pequignot_2022 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects of methylene blue (which contains hydromethylthionine) as a vasopressor adjunct in pigs but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Pereira_2017 | irrelevant | 0 | 0 | The study is an in vitro mechanistic assay of methylene blue and pyrimethamine on Neospora caninum, not a pharmacokinetic study of hydromethylthionine. |
| popPK | Pereira_2020 | irrelevant | 0 | 0 | The study investigates the antiparasitic activity of phenothiazinium dyes (like Methylene Blue) against Neospora caninum, not the pharmacokinetics of hydromethylthionine. |
| popPK | Pominova_2024 | relevant | 3 | 1 | The study investigates the pharmacokinetics of methylene blue (which is chemically identical to hydromethylthionine) in mice, but reports only qualitative/semi-quantitative time-course observations (e.g., "5-10 min") without specific compartmental parameters like CL, V, or ka. |
| popPK | Rajbanshi_2024 | irrelevant | 0 | 0 | The paper is an author response regarding the clinical use of methylene blue as a vasopressor and does not contain any pharmacokinetic parameter values. |
| popPK | Roberts_2007 | irrelevant | 0 | 0 | The paper is a review of general pharmacokinetic principles in toxicology and does not contain specific quantitative parameters for hydromethylthionine. |
| popPK | Schelter_2019 | relevant | 7 | 4 | Population PK analysis of hydromethylthionine in AD patients is described, but the numeric PK model parameters (CL, V, half-life) are not given in the evidence; only Cmax,ss values (e.g., 0.373 ng/ml) and half-lives (4 h mouse, 37 h human) appear, with the model details deferred to a separate report. |
| popPK | Shiells_2020 | relevant | 5 | 3 | Population PK exposure-response analysis of hydromethylthionine in a Phase III trial, but no CL/V/half-life values are given—only a Cmax,ss threshold (0.346 ng/ml) and a dose-estimation equation; full PK parameters likely live in supplementary material. |
| PGx | Shiells_2020 | not_relevant | 0 | 0 | The paper reports dose-response relationships and population PK/PD analyses but contains no data on genetic variants, genotypes, or pharmacogenomic effects. |
| popPK | Stevens_1990 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of MK-801 in cats and does not report pharmacokinetic parameters for hydromethylthionine. |
| popPK | Stewart_2018 | irrelevant | 0 | 0 | The paper is a review of surgical and ablative treatments for colorectal cancer metastases and contains no pharmacokinetic data for hydromethylthionine. |
| popPK | Veerman_2023 | irrelevant | 0 | 0 | The paper reports on dapsone and methotrexate intoxication, not hydromethylthionine. |
| popPK | Workum_2019 | irrelevant | 0 | 0 | The paper is a clinical case report on sodium nitrite overdose where methylthioninium (hydromethylthionine) is used as a treatment, but it does not report any quantitative pharmacokinetic parameters for the drug. |
| popPK | Xia_2020 | irrelevant | 0 | 0 | The paper focuses on the adsorption of myricetin onto starch nanoparticles and does not involve hydromethylthionine pharmacokinetics. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper is a clinical trial assessing the efficacy of photodynamic therapy for oral candidiasis and does not report any pharmacokinetic parameters for hydromethylthionine. |
| popPK | Zoungrana_2008 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy and safety of methylene blue (related to hydromethylthionine) for malaria, reporting parasite clearance and response rates, but it does not contain quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the drug itself. |
| popPK | el-Yazigi_1989 | irrelevant | 0 | 0 | The study analyzes mitoxantrone using methylene blue as an internal standard, not hydromethylthionine, and focuses on mitoxantrone pharmacokinetics in rabbits. |
| popPK | van_2026 | relevant | 10 | 3 | Population PK (non-linear mixed effects) of HMT in humans is the paper's subject, but no numeric parameter values (CL, V, etc.) appear in the evidence — they presumably live in tables/figures not provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhydromethylthionine%5D&amp;body=Drug%3A%20hydromethylthionine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hydromethylthionine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 06:20 UTC</sub>
