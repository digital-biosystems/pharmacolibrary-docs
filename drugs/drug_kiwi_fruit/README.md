<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Kiwi fruit&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;KiwiFruit_FiedlerKelly2019_reference&quot;,&quot;label&quot;:&quot;Fiedler-Kelly_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Kiwi fruit

- **generic name:** Kiwi fruit
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10641](https://go.drugbank.com/drugs/DB10641) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Kiwi_fruit">Wikipedia</a></small></p>

## Start here

> **Fiedler-Kelly_2019_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> unknown. [Run it in the simulator](drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_reference.md?tab=Simulation) · [record](drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Fiedler-Kelly_2019 · V</text><circle cx="356.0" cy="30.0" r="4" fill="#ef6c00"><title>Fiedler-Kelly_2019 · V: 2.98 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Fiedler-Kelly_2019 · V</text><circle cx="375.1" cy="46.0" r="4" fill="#ef6c00"><title>Fiedler-Kelly_2019 · V: 3.38 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Fiedler-Kelly_2019 · V/F</text><circle cx="448.3" cy="62.0" r="4" fill="#78909c"><title>Fiedler-Kelly_2019 · V/F: 5.47 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fiedler-Kelly_2019_reference](drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Fiedler-Kelly JB et al., Population pharmacokinetic modelling an…, British journal of clinical… (2019) | [10.1111/bcp.14096](https://doi.org/10.1111/bcp.14096) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'k a : Absorption…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ final](drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_final.md) | — | 1-compartment (no model) | 1 (+4 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'k a : Absorption…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ final_final_parameter_estimate](drugs/drug_kiwi_fruit/KiwiFruit_FiedlerKelly2019_final_final_parameter_estimate.md) | — | 1-compartment (no model) | 3 (+4 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Bauer_2019_reference](drugs/drug_kiwi_fruit/KiwiFruit_Bauer2019_reference.md) | — | 1-compartment (no model) | 0 | Bauer RJ, NONMEM Tutorial Part I: Description of…, CPT: pharmacometrics & syst… (2019) | [10.1002/psp4.12404](https://doi.org/10.1002/psp4.12404) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 08:59 | 28:11 | 3/1/0 | 0/0/0 | 0/0/0 | 507,391/42,173 | einfracz / qwen3.8-27b | 32 | 8/24 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 79 matched, 65 returned
- **screened:** 32  ·  **relevant:** 0
- **records:** 4  ·  extracted 1  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdullah_2023 | irrelevant | 0 | 0 | The paper reports on the synthesis and in-vitro antibacterial/antioxidant properties of barium oxide nanoparticles, with no pharmacokinetic data for kiwi_fruit. |
| popPK | Ait-Oudhia_2024 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of the biologic drug sotatercept, not kiwi_fruit. |
| popPK | Ait-Oudhia_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic and pharmacodynamic parameters for the drug sotatercept, not kiwi_fruit. |
| popPK | An_2024 | irrelevant | 0 | 0 | The paper focuses on the antimicrobial activity of myricetin derivatives against plant pathogens, not the pharmacokinetics of the drug kiwi_fruit. |
| popPK | Andrews_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the antimalarial drug OZ439, not kiwi_fruit. |
| popPK | Bauer_2019 | irrelevant | 0 | 0 | The paper is a software tutorial for NONMEM using a generic example dataset, not a pharmacokinetic study of the drug kiwi_fruit. |
| popPK | Bihorel_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug BMS-986166, not kiwi_fruit. |
| popPK | Bihorel_2023 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for molnupiravir/NHC, not kiwi_fruit. |
| popPK | Coker_2020 | irrelevant | 0 | 0 | The paper discusses parasite detection methods (coccidia) in birds, not the pharmacokinetics of the drug kiwi_fruit. |
| popPK | Darwish_2022 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics and exposure-response relationships of pimavanserin, not kiwi_fruit. |
| popPK | Darwish_2024 | irrelevant | 0 | 0 | The paper focuses on trofinetide (a drug for Rett syndrome), not the fruit kiwi_fruit, and contains no pharmacokinetic data for kiwi_fruit. |
| popPK | Darwish_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for the drug trofinetide, not for kiwi_fruit. |
| popPK | Darwish_2025_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the drug trofinetide, not kiwi_fruit. |
| popPK | Darwish_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for remlifanserin, not kiwi_fruit. |
| popPK | Davies_2016 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of ivacaftor (a CFTR modulator), not kiwi_fruit; "KIWI" is only the study acronym. |
| popPK | Fiedler-Kelly_2019 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for fremanezumab, not kiwi_fruit. |
| popPK | Habtewold_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for efavirenz and its metabolite in HIV patients, not for the subject drug kiwi_fruit. |
| popPK | He_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for paclitaxel, not kiwi_fruit. |
| popPK | Hou_2026 | irrelevant | 0 | 0 | The paper is a plant pathology study evaluating the antifungal efficacy of allicin on kiwifruit disease, not a pharmacokinetic study of a drug named kiwi_fruit. |
| popPK | Ji_2022 | irrelevant | 0 | 0 | The paper is a study on supramolecular chemistry for plant disease control and does not contain any pharmacokinetic data for kiwi fruit. |
| popPK | Jones_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fremanezumab, not kiwi_fruit. |
| popPK | Jones_2022 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study of tuberculosis biomarkers (LAM and CFU) and does not report pharmacokinetic parameters for the subject drug kiwi_fruit. |
| popPK | Jung_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not kiwi_fruit. |
| popPK | Kang_2020 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for quizartinib and its metabolite AC886, not for the drug kiwi_fruit. |
| popPK | Kang_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and concentration-QTc relationship of quizartinib, not kiwi_fruit. |
| popPK | Larson_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftolozane-tazobactam, not for the specified drug kiwi_fruit. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper describes the population pharmacokinetics of IVIG (immunoglobulin) for treating multifocal motor neuropathy, not the subject drug kiwi_fruit. |
| popPK | Melyan_2026 | irrelevant | 0 | 0 | The paper is a phytochemical review of Actinidia arguta (kiwi fruit) and contains no pharmacokinetic parameters (CL, V, t1/2, etc.) for the drug. |
| popPK | Naik_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug TAK-875 (a GPR40 agonist), not for kiwi_fruit. |
| popPK | Pan_2026 | irrelevant | 0 | 0 | The study is about the antifungal activity of chemical derivatives against a plant disease (kiwi fruit rot) and contains no pharmacokinetic data for a drug. |
| popPK | Periclou_2020 | irrelevant | 0 | 0 | The paper reports PK/PD parameters for cariprazine, not kiwi_fruit. |
| popPK | Popovic_2013 | irrelevant | 0 | 0 | The paper describes the biochemical characterization of a recombinant plant proteinase inhibitor from kiwifruit, not the pharmacokinetics of kiwi_fruit as a drug. |
| popPK | Roepcke_2018 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of the monoclonal antibody TAK-079 in monkeys, not kiwi_fruit. |
| popPK | Rosenfeld_2018 | irrelevant | 0 | 0 | The study is about the pharmacokinetics of ivacaftor, not kiwi_fruit. |
| popPK | Rosenfeld_2019 | irrelevant | 0 | 0 | The study is about ivacaftor (a drug for cystic fibrosis), not kiwi_fruit, and the evidence contains no PK parameters for the target drug. |
| popPK | Röhr_2024 | irrelevant | 0 | 0 | The paper discusses the "Kiwi" Addenbrooke's Cognitive Examination (a cognitive test named after the country, not the fruit) in the context of dementia risk, not the pharmacokinetics of the drug kiwi_fruit. |
| popPK | Scheltema_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetics of the drugs toltrazuril and diclazuril in kiwi birds, rather than pharmacokinetic parameters for the drug 'kiwi_fruit'. |
| popPK | Sharma_2020 | irrelevant | 0 | 0 | The study is a clinical observation of hypersensitivity reactions to food, not a pharmacokinetic study, and provides no disposition parameters for kiwi fruit. |
| popPK | Shi_2025 | irrelevant | 0 | 0 | The study focuses on the production and application of an enzyme (mannanase) in juice clarification, not on the pharmacokinetics of kiwi fruit or its compounds. |
| popPK | Singh_2026 | irrelevant | 0 | 0 | The subject drug of the study is diclazuril (in kiwi), whereas the required drug is kiwi_fruit, which is not a drug in this context. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ceftolozane and tazobactam, not kiwi_fruit. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkiwi_fruit%5D&amp;body=Drug%3A%20kiwi_fruit%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_kiwi_fruit%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 08:57 UTC</sub>
