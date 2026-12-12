<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bebtelovimab&quot;}]"></div>

# Bebtelovimab

- **generic name:** Bebtelovimab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16755](https://go.drugbank.com/drugs/DB16755) · **PubChem:** none
- **groups:** approved, withdrawn

## About

**Description.** Bebtelovimab (LY-COV1404, LY-3853113) is a human monoclonal antibody approved for emergency use in the treatment of COVID-19. It binds to a portion of the SARS-CoV-2 spike (S) protein's receptor-binding domain, thereby preventing spike protein interaction with ACE2 and subsequent viral entry into host cells. Bebtelovimab is notable in that the epitope to which it binds appears infrequently mutated, making it a viable candidate for use in resistant SARS-CoV-2 strains (i.e. variants of concern, VOCs), including the B.1.617.2 (Delta) and B.1.1.529 (Omicron) variants.[A245353] This is in contrast to previously developed COVID-19 monoclonal antibody treatments - including [bamlanivimab], [etesevimab], [casirivimab], and [imdevimab] - which have been found ineffective in the treatment of COVID-19 caused by the Omicron variant.[L40328]

Bebtelovimab was issued an emergency use authorization (EUA) by the FDA on February 11, 2022, for the treatment of mild-to-moderate COVID-19 in select patients.[L40313] In November 2022, the FDA updated the Health Care Provider Fact Sheet for bebtelovimab to inform of its expected reduced activity against certain emerging Omicron subvariants of SARS-CoV-2.[L43827] On November 30, 2022, the EUA for bebtelovimab was officially withdrawn due to a lack of efficacy against Omicron subvariants, therefore bebtelovimab is no longer authorized for emergency use in the US.[L44241]

**Indication.** Bebtelovimab currently has no approved indications.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB16755">DrugBank DB16755</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 19:52 | 4:44 | 0/0/0 | 0/0/0 | 0/0/0 | 197,783/4,106 | einfracz / qwen3.8-27b | 7 | 0/7 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 30 matched, 20 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cox_2023 | irrelevant | 0 | 0 | This is an in-vitro review of viral neutralization and variant resistance, not a pharmacokinetic study, and contains no PK parameters for bebtelovimab. |
| PGx | Esposito_2022 | not_relevant | 0 | 0 | The text discusses pediatric therapy for COVID-19 but does not report pharmacogenomic data linking gene variants to the PK/PD of bebtelovimab. |
| popPK | Fiaschi_2024 | irrelevant | 0 | 0 | The study is an in vitro antiviral efficacy assessment (IC50, CC50, synergy scores) and does not report pharmacokinetic disposition parameters for bebtelovimab. |
| popPK | Garg_2023 | irrelevant | 0 | 0 | The paper is a review of antiviral efficacy against SARS-CoV-2 variants and does not contain any pharmacokinetic data or quantitative disposition parameters for bebtelovimab. |
| popPK | Gonzalez-Bocco_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of sotrovimab, not bebtelovimab. |
| popPK | Haddad_2022 | irrelevant | 0 | 0 | The paper is a review of clinical efficacy for various COVID-19 treatments and does not report pharmacokinetic parameters (CL, V, etc.) for bebtelovimab. |
| popPK | Hirsch_2022 | irrelevant | 0 | 0 | The paper is a Cochrane systematic review on the efficacy of SARS-CoV-2 neutralizing antibodies for prophylaxis and does not report pharmacokinetic parameters for bebtelovimab. |
| PGx | Holland_2023 | not_relevant | 0 | 0 | The paper describes viral genotyping and resistance mutations, not human pharmacogenomic variants affecting drug PK or PD. |
| popPK | Jansen_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of rimteravimab (XVR011), not bebtelovimab. |
| popPK | Ks_2023 | irrelevant | 0 | 0 | This is an in-silico molecular docking and homology modeling study analyzing antibody binding affinity and resistance mechanisms, not a pharmacokinetic study. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for HFB30132A, not bebtelovimab. |
| popPK | McCreary_2022 | irrelevant | 0 | 0 | The paper is a retrospective cohort study analyzing clinical outcomes (hospitalization/death odds ratios) rather than a pharmacokinetic study, and it contains no disposition parameters like clearance or volume. |
| popPK | Samimi_2024 | irrelevant | 0 | 0 | The paper focuses on in silico vaccine design and mentions bebtelovimab only as a receptor/antibody for binding prediction, not for pharmacokinetic analysis. |
| popPK | Teli_2022 | irrelevant | 0 | 0 | The paper focuses on fragment-based design of SARS-CoV-2 Mpro inhibitors and contains no pharmacokinetic data for bebtelovimab. |
| PGx | Wanounou_2022 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions between ritonavir-boosted nirmatrelvir and antiseizure medications, mentioning bebtelovimab only as an alternative option with no pharmacogenomic or PK/PD data provided. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper focuses on the neutralization efficacy and mechanism of the antibody XG005, not the pharmacokinetic parameters (CL, V, etc.) of bebtelovimab. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The paper focuses on the neutralization mechanism and efficacy of antibody XG005 against SARS-CoV-2, not the pharmacokinetics of bebtelovimab. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The paper identifies small-molecule compounds (DOTAP, cefotiam, melittin, teicoplanin) as SARS-CoV-2 entry inhibitors and does not involve the drug bebtelovimab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbebtelovimab%5D&amp;body=Drug%3A%20bebtelovimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bebtelovimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
