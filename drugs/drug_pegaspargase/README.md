<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;pegaspargase&quot;}]"></div>

# pegaspargase

- **generic name:** pegaspargase
- **ATC codes:** `L01XX24`
- **DrugBank:** [DB00059](https://go.drugbank.com/drugs/DB00059) · **PubChem:** none
- **groups:** approved, investigational

## About

Pegaspargase is an antineoplastic agent, specifically a PEGylated form of asparaginase, used to treat acute lymphoblastic leukemia. It is given by intravenous infusion or intramuscular injection.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7160547](https://www.wikidata.org/wiki/Q7160547), [Wikipedia](https://en.wikipedia.org/wiki/Pegaspargase?oldid=1352779245) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="306.7" y1="18" x2="306.7" y2="58" stroke="#ddd"/><text x="306.7" y="72" font-size="10" text-anchor="middle">0.1</text><line x1="423.3" y1="18" x2="423.3" y2="58" stroke="#ddd"/><text x="423.3" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Würthwein_2021 · CL</text><circle cx="274.8" cy="30.0" r="4" fill="#ef6c00"><title>Würthwein_2021 · CL: 0.05334 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Borghorst_2011_PAGE · CL</text><circle cx="521.6" cy="46.0" r="4" fill="#ef6c00"><title>Borghorst_2011_PAGE · CL: 6.95 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Borghorst_2011_PAGE_reference](drugs/drug_pegaspargase/Pegaspargase_Borghorst2011_reference.md) | — | 1-compartment (no model) | 2 | S. Borghorst et al., Age Dependent Volume of Distribution of…, PAGE (2011) | — |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22 — no SI value to build from</sub> | [Dam_2024_reference](drugs/drug_pegaspargase/Pegaspargase_Dam2024_reference.md) | — | 1-compartment (no model) | 1 | Dam M et al., Increase in peg-asparaginase clearance…, Leukemia (2024) | [10.1038/s41375-024-02153-6](https://doi.org/10.1038/s41375-024-02153-6) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22, Q61 — no SI value to build from</sub> | [Kloos_2021_reference](drugs/drug_pegaspargase/Pegaspargase_Kloos2021_reference.md) | — | 1-compartment (no model) | 2 | Kloos RQH et al., Individualized dosing guidelines for PE…, Haematologica (2021) | [10.3324/haematol.2019.242289](https://doi.org/10.3324/haematol.2019.242289) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'CLinitial [L/day…</sub><br><sub>blocking: disposition incomplete — clearance/elimination from this paper; review-gap-fill…</sub> | [Würthwein_2021_reference](drugs/drug_pegaspargase/Pegaspargase_Wrthwein2021_reference.md) | — | 1-compartment (no model) | 5 (+1 cov.) | Würthwein G et al., Population Pharmacokinetics of PEGylate…, European journal of drug me… (2021) | [10.1007/s13318-021-00670-8](https://doi.org/10.1007/s13318-021-00670-8) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Acharya_2023_PAGE_reference](drugs/drug_pegaspargase/Pegaspargase_Acharya2023_reference.md) | — | 1-compartment (no model) | 5 | Chayan Acharya et al., Population PK analysis of Pegaspargase…, PAGE (2023) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Hempel_2010_reference](drugs/drug_pegaspargase/Pegaspargase_Hempel2010_reference.md) | — | 1-compartment (no model) | 0 | Hempel G et al., A population pharmacokinetic model for…, British journal of haematol… (2010) | [10.1111/j.1365-2141.2009.07923.x](https://doi.org/10.1111/j.1365-2141.2009.07923.x) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Koh_2025_reference](drugs/drug_pegaspargase/Pegaspargase_Koh2025_reference.md) | — | 1-compartment (no model) | 0 | Koh K et al., Phase 2 multicenter study of pegasparga…, International journal of he… (2025) | [10.1007/s12185-025-03976-4](https://doi.org/10.1007/s12185-025-03976-4) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pegaspargase).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: L-asparagine (substrate), SERPINA7 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 07:01 | 0:01 | 4/3/0 | 0/0/0 | 0/0/0 | 2,530/28 | einfracz / qwen3.8-27b | 26 | 1/24 | 24/2 | 0 |

## Coverage

- **PubMed hits:** 150 matched, 72 returned
- **screened:** 8  ·  **relevant:** 8
- **records:** 7  ·  extracted 0  ·  needs review 4  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Borghorst_2011_PAGE.pdf` | S. Borghorst et al., Age Dependent Volume of Distribution of…, PAGE (2011) | popPK | 10 |  |  | The paper reports specific numeric values for volume of distribution (Vi) and clearance (Cl) for pegaspargase in a population pharmacokinetic study. |

<sub>queue written 2026-12-08 02:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amer_2025 | irrelevant | 0 | 0 | The paper is a review on peptide delivery mechanisms and does not report pharmacokinetic parameters for pegaspargase. |
| popPK | Appel_2008 | irrelevant | 2 | 0 | The paper investigates pharmacodynamic effects (amino acid depletion, apoptosis) and clinical response to PEG-asparaginase, but it does not report specific quantitative pharmacokinetic parameters such as clearance (CL), volume of distribution (V), or half-life in the provided text. |
| PGx | Appel_2008 | not_relevant | 1 | 0 | The study reports differences in clinical response (PD) based on leukemic immunophenotype and karyotype, not germline host pharmacogenomic variants affecting pegaspargase PK/PD. |
| popPK | Avramis_2002 | relevant | 8 | 1 | The abstract reports a specific half-life for pegaspargase, but the full text indicates the population pharmacodynamic/kinetic model details (CL, V, etc.) are in the full article or supplementary data not provided here, and the primary focus is clinical efficacy/PD. |
| popPK | Avramis_2005 | irrelevant | 2 | 0 | The paper is a review discussing pharmacodynamic relationships (amino acid deamination) rather than reporting specific quantitative PK disposition parameters (CL, V, etc.) for pegaspargase. |
| popPK | Avramis_2007 | relevant | 3 | 0 | The paper reports population PK-PD modeling results for pegaspargase in humans, but the provided abstract text lacks specific numeric parameter values (CL, V, etc.), which are likely in the full text or figures. |
| popPK | Avramis_2007_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Erwinia asparaginase (erwinase), not pegaspargase, which is only mentioned as a background comparator. |
| popPK | Borghorst_2014 | irrelevant | 2 | 0 | Pegaspargase (Oncaspar) is a comparator drug to the subject MC0609, and no numeric PK parameters for pegaspargase are provided in the evidence. |
| popPK | Brooks_2024_PAGE | relevant | 9 | 1 | The paper is a population pharmacokinetic study of pegaspargase, but specific numeric parameter values (CL, V) are described qualitatively or referenced from previous models rather than tabulated in the provided abstract/text. |
| PGx | Cecconello_2025 | not_relevant | 3 | 5 | The paper reports no statistically significant association between specific genetic variants and the tested PK/PD outcomes (toxicities), so it does not report a pharmacogenomic effect. |
| popPK | Centanni_2024_PAGE | relevant | 9 | 2 | The paper describes a population pharmacokinetic model for pegaspargase in humans with specific structural details (1-compartment, time-varying CL, absorption mix), but the specific numeric parameter estimates (values for CL, V, ka, etc.) are not provided in the extracted text. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is a study on human antibody polyreactivity and sequence features, not a pharmacokinetic study of pegaspargase. |
| popPK | Christensen_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methotrexate (MTX), using asparaginase/pegaspargase only as a co-administered agent causing hypoalbuminemia, not as the subject of PK analysis. |
| popPK | Dam_2025 | relevant | 9 | 4 | The paper reports a pharmacokinetic model for pegaspargase with quantitative values for bioavailability (0.844) and absorption rate constant (0.323 1/day), but specific clearance and volume parameters are not explicitly listed in the text, likely residing in supplementary material or figures. |
| popPK | Fernandez_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for native E. coli asparaginase, using pegaspargase only as a comparator for hypersensitivity reactions, and contains no quantitative PK data for pegaspargase. |
| popPK | Keating_1993 | irrelevant | 2 | 0 | The abstract mentions a one-compartment model and half-life but does not provide specific quantitative numeric values for clearance, volume, or half-life. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review of natural polysaccharide hydrogels for colorectal cancer treatment and does not contain any pharmacokinetic data or parameters for pegaspargase. |
| popPK | Lin_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for JZP458 (Erwinia asparaginase), not pegaspargase (Pegasys). |
| popPK | Maese_2023 | irrelevant | 0 | 0 | The study evaluates a different asparaginase (Erwinia) rather than pegaspargase, and contains no population PK parameters for the subject drug. |
| popPK | Maese_2025 | irrelevant | 0 | 0 | The study evaluates recombinant Erwinia asparaginase (JZP458), not pegaspargase, which is only mentioned as the prior therapy for which patients developed hypersensitivity. |
| popPK | Matherne_2025 | irrelevant | 2 | 1 | The study models the pharmacokinetics of calaspargase pegol (CAL-PEG), not pegaspargase, which is only mentioned as a comparator or prior allergen. |
| popPK | Meyer_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ruxolitinib, not pegaspargase, which is only mentioned as a background treatment option in prior studies. |
| popPK | Miljak_2026 | irrelevant | 0 | 0 | The paper focuses on the formulation and bioavailability of alpha-lipoic acid, not pegaspargase. |
| popPK | Panetta_2009 | irrelevant | 2 | 0 | The study compares native and PEG asparaginase (comparator drugs) and does not report quantitative PK parameters for pegaspargase (specifically the *O.* *sativa* formulation). |
| popPK | Panetta_2020 | irrelevant | 1 | 0 | The study examines Erwinia asparaginase, a different formulation from pegaspargase, and reports activity duration rather than specific PK parameters like clearance or volume. |
| popPK | Panetta_2021 | relevant | 9 | 0 | The study is a PK-PD investigation of pegaspargase in humans, but the provided evidence contains pharmacodynamic outcomes (depletion duration) rather than quantitative pharmacokinetic parameters (CL, V, etc.) which are likely in the full text or supplementary materials. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetic modeling and does not mention pegaspargase or provide specific quantitative PK parameters for it. |
| popPK | Sassen_2017 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for Erwinia asparaginase, not pegaspargase (PEG-asparaginase), which is mentioned only as a comparator. |
| popPK | Sassen_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of prednisolone, with pegaspargase only mentioned as a co-administered drug in the treatment protocol. |
| popPK | Sethuramalingam_2026 | relevant | 10 | 4 | The paper is a human population PK study of pegaspargase (P-Asp) reporting model structure, ka estimates, and t1/2 in the text, but the specific numeric values for Clearance (CL) and Volume (V) are in Table 3 which is not included in the evidence. |
| popPK | Siebel_2022 | relevant | 10 | 4 | The paper is a population PK study of pegaspargase in humans and reports specific numeric values for Q and CL covariates, but the primary population typical values for CL and V are in the referenced Table 3 which is not fully visible in the provided evidence snippet. |
| popPK | Vasović_2026 | irrelevant | 0 | 0 | The paper is a review of oral peptide delivery technologies and does not report pharmacokinetic parameters for pegaspargase. |
| popPK | Würthwein_2017 | relevant | 10 | 0 | The paper reports a population PK model for pegaspargase (Oncaspar) in humans with specific modeling details, but no quantitative parameter values (e.g., median CL, V) are provided in the extracted evidence text. |
| popPK | Würthwein_2017_PAGE | relevant | 10 | 1 | The paper describes a population PK model for pegaspargase with time-varying clearance, but the specific numeric parameter estimates (CL, V, etc.) are not provided in the abstract or evidence text. |
| popPK | Würthwein_2018_PAGE | relevant | 9 | 0 | The study describes a population pharmacokinetic model for pegaspargase in children and reports qualitative changes in parameters (e.g., 68% decrease in CLP), but the specific numeric PK parameter estimates (CL, V, Q, etc.) are not provided in the text. |
| popPK | Würthwein_2025 | relevant | 10 | 2 | The paper is a population pharmacokinetic study of pegaspargase reporting model-based parameter changes (e.g., -60% clearance, -30% volume), but specific numeric parameter values (CL, V, Q, half-life) are contained in the Electronic Supplementary Material (Table S4, S7) which is not provided in the evidence. |
| popPK | Yao_2025 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of population pharmacokinetic modeling research generally and does not report specific PK parameters for pegaspargase. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper is a network meta-analysis comparing the efficacy and safety of chemotherapy regimens for peripheral T-cell lymphoma and does not report pharmacokinetic parameters for pegaspargase. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpegaspargase%5D&amp;body=Drug%3A%20pegaspargase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pegaspargase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 02:48 UTC</sub>
