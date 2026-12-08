<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01C&quot;,&quot;href&quot;:&quot;atc/J01C.md&quot;},{&quot;label&quot;:&quot;tazobactam&quot;}]"></div>

# tazobactam

- **generic name:** tazobactam
- **ATC codes:** `J01CG02`
- **DrugBank:** [DB01606](https://go.drugbank.com/drugs/DB01606) · **PubChem:** [CID 123630](https://pubchem.ncbi.nlm.nih.gov/compound/123630)
- **molar mass:** 300.291 g/mol (C10H12N4O5S) — DrugBank
- **groups:** approved, investigational

## About

Tazobactam is a beta-lactamase inhibitor used in combination with piperacillin to treat infections caused by Pseudomonas aeruginosa. It is given by intravenous injection. It is an approved drug used in clinical practice.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q423376](https://www.wikidata.org/wiki/Q423376), [Wikipedia](https://en.wikipedia.org/wiki/Tazobactam?oldid=1366237726) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tazobactam | parent | 300.291 | C10H12N4O5S | DrugBank | [123630](https://pubchem.ncbi.nlm.nih.gov/compound/123630) | Lavigne_2019_PAGE, Weinelt_2019_PAGE |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Lavigne_2019_PAGE · CL</text><circle cx="304.8" cy="30.0" r="4" fill="#ef6c00"><title>Lavigne_2019_PAGE · CL: 4.53 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Weinelt_2019_PAGE · CL</text><circle cx="462.4" cy="46.0" r="4" fill="#ef6c00"><title>Weinelt_2019_PAGE · CL: 36 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="74" stroke="#ddd"/><text x="365.0" y="88" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Weinelt_2019_PAGE · V</text><circle cx="423.5" cy="30.0" r="4" fill="#ef6c00"><title>Weinelt_2019_PAGE · V: 21.6 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Lavigne_2019_PAGE · V1</text><circle cx="249.6" cy="46.0" r="4" fill="#ef6c00"><title>Lavigne_2019_PAGE · V1: 2.19 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Weinelt_2019_PAGE · V1</text><circle cx="307.6" cy="62.0" r="4" fill="#ef6c00"><title>Weinelt_2019_PAGE · V1: 4.7 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'CLd' 1.04 L ≠ Q3…</sub> | [Lavigne_2019_PAGE_reference](drugs/drug_tazobactam/Tazobactam_Lavigne2019_reference.md) | — | 2-compartment (no model) | 5 | Jean Lavigne et al., Population Pharmacokinetics of Piperaci…, PAGE (2019) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q1, Q3 — no SI value to build from</sub> | [Weinelt_2019_PAGE_reference](drugs/drug_tazobactam/Tazobactam_Weinelt2019_reference.md) | — | general linear (no model) | 9 | Ferdinand A. Weinelt et al., A joint pharmacokinetic model of pipera…, PAGE (2019) | — |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [DeCock_2016_PAGE_reference](drugs/drug_tazobactam/Tazobactam_DeCock2016_reference.md) | — | 1-compartment (no model) | 0 | Pieter A.J.G. De Cock et al., piperacillin-tazobactam pharmacokinetic…, PAGE (2016) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Olivares_2024_PAGE_Shannon_index](drugs/drug_tazobactam/pd_Olivares_2024_PAGE_Shannon_index.md) | Shannon index ← tazobactam · indirect response — drug inhibits the production of Shannon index | — | Carlos Olivares et al., Mathematical Modeling Of Gut Microbiota…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Abodakpi_2019_MIC](drugs/drug_tazobactam/pd_Abodakpi_2019_MIC.md) | piperacillin MIC ← tazobactam · direct sigmoid Emax (Hill) effect | — | Abodakpi H et al., Optimal Piperacillin-Tazobactam Dosing…, Antimicrobial agents and ch… (2019) | [10.1128/AAC.01906-18](https://doi.org/10.1128/AAC.01906-18) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 20:08 | 0:00 | 2/1/0 | 1/1/0 | 0/0/0 | 2,107/31 | einfracz / qwen3.8-27b | 10 | 0/10 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 252 matched, 20 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abodakpi_2019 | irrelevant | 2 | 0 | The study focuses on in-vitro pharmacodynamics and efficacy using a hollow-fiber infection model rather than reporting quantitative population pharmacokinetic parameters for tazobactam. |
| popPK | Annane_2026_PAGE | irrelevant | 2 | 2 | The study reports pharmacokinetic parameters for piperacillin, not tazobactam, despite tazobactam being part of the co-administered combination drug. |
| popPK | Anon_2014_ACoP | irrelevant | 0 | 0 | no_text gate: only 397 chars of text extracted (&lt; 400) |
| popPK | Anon_2014_ACoP_2 | irrelevant | 0 | 0 | no_text gate: only 240 chars of text extracted (&lt; 400) |
| popPK | Assefa_2024 | irrelevant | 1 | 0 | The paper is a systematic review of PK/PD targets (efficacy indices like fT&gt;CT) and does not report pharmacokinetic disposition parameters (clearance, volume, half-life) for tazobactam. |
| popPK | Benítez-Cano_2026 | relevant | 7 | 2 | The study is a population PK trial for tazobactam (as part of ceftolozane/tazobactam) in humans, but the specific numeric PK parameters (CL, V, Q) are likely in the supplementary material or tables not provided, with only AUC and penetration ratios visible in the text. |
| popPK | Cho_2015 | irrelevant | 2 | 0 | This is a general drug monograph/review focusing on ceftolozane, and while it mentions that a two-compartment model describes tazobactam's PK, it does not report specific quantitative parameter values (CL, V, etc.) in the provided text. |
| popPK | Cojutti_2025 | irrelevant | 1 | 0 | The study performs population PK modeling exclusively for ceftolozane, explicitly stating that only ceftolozane concentrations were modeled, while tazobactam concentrations were measured but not used for parameter estimation. |
| popPK | Dheyriat_2022 | irrelevant | 0 | 0 | The study is a PK/PD simulation evaluating dosage regimens, not a primary study reporting quantitative disposition parameters for tazobactam. |
| popPK | Dohmann_2025 | irrelevant | 1 | 1 | The study models the pharmacokinetics of piperacillin (the companion drug) and explicitly states that only piperacillin concentrations were measured and modeled, not tazobactam. |
| popPK | Dumitrescu_2013_ACoP | irrelevant | 2 | 0 | The study is a Monte Carlo simulation of Piperacillin PK/PD (referencing an external PZT model) and contains no original quantitative PK parameter values for Tazobactam. |
| popPK | El-Haffaf_2021 | irrelevant | 1 | 1 | This is a review article summarizing range of parameters from other studies rather than an original study reporting a specific PK model or single set of numeric values for tazobactam. |
| popPK | ElHaffaf_2021_PAGE | irrelevant | 5 | 0 | The paper is a simulation study evaluating the impact of unbound fraction on model performance rather than reporting original quantitative PK parameters (CL, V) for tazobactam, and no specific numeric parameter values for tazobactam are provided in the evidence. |
| popPK | Gatti_2021 | irrelevant | 1 | 0 | The paper is a narrative review focusing on clinical issues and therapeutic drug monitoring, and it does not report original quantitative pharmacokinetic parameter values for tazobactam. |
| popPK | Hemmersbach-Miller_2023 | relevant | 10 | 2 | The study is a population PK analysis of tazobactam in humans, but the specific numeric parameter values (CL, V, etc.) are not explicitly listed in the provided text, which focuses on covariate impacts and simulation conclusions. |
| popPK | Laporte-Amargos_2026 | irrelevant | 1 | 0 | The study characterizes the population pharmacokinetics of piperacillin only, and the full text explicitly states that tazobactam concentrations were not measured. |
| popPK | Li_2014_ACoP_4 | irrelevant | 1 | 0 | The paper describes a simulation study to evaluate statistical methods for PK/PD target attainment prediction using hypothetical BSV cases, without reporting specific quantitative population pharmacokinetic parameter estimates (e.g., CL, V mean values) for tazobactam. |
| popPK | Lodise_2006 | irrelevant | 2 | 0 | The paper is a review discussing pharmacodynamic concepts and mentions the application of PK modeling to piperacillin-tazobactam, but it does not report original quantitative PK parameter values (CL, V, etc.) for tazobactam in the provided text. |
| popPK | Lombardi_2024 | irrelevant | 0 | 0 | The paper is a clinical review discussing antibiotics in liver transplantation where tazobactam is only a component of combination therapies (ceftolozane/tazobactam, piperacillin-tazobactam) and no specific quantitative PK parameters for tazobactam itself are reported. |
| popPK | Lombardi_2026 | irrelevant | 0 | 0 | The paper is a clinical review of antibiotic combinations (including tazobactam) and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for tazobactam itself. |
| popPK | Mueller_2024_PAGE | relevant | 9 | 1 | The paper is a population PK study of tazobactam in piglets, but the specific numeric parameter values (CL, V, etc.) are not provided in the abstract text. |
| popPK | OJeanson_2023_PAGE | irrelevant | 6 | 0 | The paper is a simulation study using literature-derived PK models to calculate PD target attainment, and no numeric PK parameter values (CL, V, etc.) for tazobactam are present in the provided evidence. |
| popPK | Olivares_2024_PAGE | irrelevant | 3 | 0 | The paper reports PK for piperacillin, ceftriaxone, and ceftazidime, but provides no quantitative PK parameters (CL, V, etc.) for tazobactam, which is only part of the piperacillin/tazobactam formulation mentioned. |
| popPK | Principe_2022 | irrelevant | 0 | 0 | The paper is a review of new beta-lactam/beta-lactamase inhibitor combinations and does not report quantitative population pharmacokinetic parameters for tazobactam as the subject drug, mentioning it only as part of comparator regimens like piperacillin-tazobactam or in the context of new inhibitors like enmetazobactam. |
| popPK | Rando_2024 | irrelevant | 1 | 1 | The paper is a systematic review without original extracted numeric parameter values in the provided evidence. |
| popPK | Roberts_2025 | irrelevant | 4 | 0 | The study reports a population PK model for piperacillin and meropenem, and while tazobactam concentrations were measured and mentioned, the text focuses on piperacillin parameters and does not provide specific quantitative disposition parameter values (CL, V, Q) for tazobactam itself in the main text. |
| popPK | Shen_2023 | irrelevant | 0 | 0 | The paper is a review article discussing general principles of PK/PD modeling and referencing other drugs' data, without providing original quantitative PK parameter values for tazobactam. |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for piperacillin, not tazobactam, despite the combination product being used. |
| popPK | Tseng_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters exclusively for piperacillin, not tazobactam. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btazobactam%5D&amp;body=Drug%3A%20tazobactam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tazobactam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 19:47 UTC</sub>
