<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;GVAX&quot;}]"></div>

# GVAX

- **generic name:** GVAX
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17276](https://go.drugbank.com/drugs/DB17276) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/GVAX">Wikipedia</a></small></p>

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
| 2026-12-14 10:14 | 7:59 | 0/0/0 | 0/0/0 | 0/0/0 | 299,157/7,046 | einfracz / qwen3.8-27b | 11 | 7/4 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 34 matched, 34 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alson_2020 | irrelevant | 0 | 0 | The paper is an immunology study evaluating the efficacy of a GVAX vaccine in a mouse model, reporting immune markers (cytokines, T-cell proliferation) rather than pharmacokinetic parameters (CL, V, ka). |
| popPK | Amedei_2014 | irrelevant | 0 | 0 | The paper is a review of pancreatic cancer immunotherapy and does not report any quantitative pharmacokinetic parameters for GVAX. |
| popPK | Bever_2021 | irrelevant | 0 | 0 | The study is a clinical trial evaluating pharmacodynamic endpoints (immune cell counts) and safety, with no report of pharmacokinetic parameters for GVAX. |
| popPK | Bever_2026 | irrelevant | 0 | 0 | The paper is a clinical immunology study focusing on T-cell responses and efficacy, with no pharmacokinetic parameters reported for GVAX. |
| popPK | Blair_2017 | irrelevant | 0 | 0 | The paper is a review of immunotherapy combinations for pancreatic cancer and contains no pharmacokinetic data or quantitative disposition parameters for gvax. |
| popPK | Christenson_2024 | irrelevant | 0 | 0 | The paper is a clinical immunology study analyzing KRAS mutations and immune response to GVAX, containing no pharmacokinetic parameters or disposition data. |
| popPK | De_2015 | irrelevant | 0 | 0 | The study focuses on immunological markers (thyroglobulin antibodies) and survival outcomes, not pharmacokinetic parameters. |
| popPK | Higano_2008 | irrelevant | 0 | 0 | The study evaluates an immunotherapy (GVAX) and reports clinical outcomes and immunogenicity, but does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for the drug itself. |
| popPK | Jacobsen_2024 | irrelevant | 0 | 0 | The paper describes a phase I clinical trial of a cellular vaccine for follicular lymphoma and does not report any pharmacokinetic parameters for gvax. |
| popPK | Jhaveri_2016 | irrelevant | 0 | 0 | The paper focuses on identifying antibody biomarkers in pancreatic cancer patients treated with GVAX, not on pharmacokinetic parameters. |
| popPK | Johnson_2025 | irrelevant | 0 | 0 | The paper describes a conceptual framework for systems biology modeling and does not contain any pharmacokinetic data for gvax. |
| popPK | Kim_2019 | irrelevant | 0 | 0 | The paper is an immunology study on a Listeria-based vaccine (Lm-ANXA2) and does not report pharmacokinetic parameters for GVAX, which is only mentioned as background context. |
| popPK | Lacher_2018 | irrelevant | 0 | 0 | The paper describes the molecular fingerprint and immune mechanism of action of the GVAX cell line (SV-BR-1-GM) but contains no pharmacokinetic data or disposition parameters. |
| popPK | Lasek_2021 | irrelevant | 0 | 0 | The paper is a review of clinical trials for cancer vaccines (including GVAX) focusing on efficacy and survival outcomes, not pharmacokinetic parameters. |
| popPK | Lipson_2015 | irrelevant | 0 | 0 | The study is a Phase I clinical trial focusing on safety and pharmacodynamic/immunologic outcomes (GM-CSF levels, immune cell subsets) of the Melanoma GVAX vaccine, and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Marks_2014 | irrelevant | 0 | 0 | The paper is a review of clinical trial outcomes for metastatic pancreatic cancer and does not report any pharmacokinetic parameters for GVAX. |
| popPK | Nemunaitis_2003 | irrelevant | 0 | 0 | The paper describes a clinical trial of GVAX as a therapeutic vaccine and reports clinical/immunological outcomes, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Nemunaitis_2006 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the cytokine GM-CSF secreted by the vaccine, not for the GVAX vaccine itself, and no quantitative PK parameters for the drug are provided. |
| popPK | Obradovic_2020 | irrelevant | 0 | 0 | The study focuses on immunological effects (T-cell infiltration) of GVAX and does not report any pharmacokinetic parameters. |
| popPK | Rogers_2019 | irrelevant | 0 | 0 | The paper describes an immunological mechanism of an IL-2 fusion toxin and its effect on tumor growth in mice, containing no pharmacokinetic parameters for GVAX. |
| popPK | Sancho-Araiz_2021 | irrelevant | 0 | 0 | The paper models antitumor efficacy in mice using immunotherapies (antigen, TLR agonist, checkpoint inhibitor) and does not report pharmacokinetic parameters for gvax. |
| popPK | Small_2007 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the safety and efficacy of GVAX as an immunotherapy, reporting clinical endpoints (survival, PSA) rather than pharmacokinetic parameters. |
| popPK | Soares_2015 | irrelevant | 0 | 0 | The paper is an immunological study of GVAX vaccine efficacy in mice, reporting immune cell counts and survival rates, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for GVAX. |
| popPK | Tani_2004 | irrelevant | 0 | 0 | The paper reports clinical and immunological outcomes (immune response, survival) of a cancer vaccine, not pharmacokinetic disposition parameters (CL, V, t1/2) for the drug. |
| popPK | Urman_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the safety and immunological efficacy of GVAX, not a pharmacokinetic study, and contains no quantitative disposition parameters (CL, V, etc.). |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is an immunohistochemistry study analyzing tumor microenvironment changes and immune cell infiltration, not a pharmacokinetic study, and contains no PK parameters for GVAX. |
| popPK | Xia_2016 | irrelevant | 0 | 0 | The paper focuses on immunological responses (antibody titers) to GVAX, not pharmacokinetic disposition parameters. |
| popPK | Yarchoan_2020 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of GVAX as an immunotherapy and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Yuan_2016 | irrelevant | 0 | 0 | The paper is a review/commentary on immunoproteomics and tumor antigen identification in GVAX-treated patients, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper is a review of immune therapy in pancreatic cancer and does not report any pharmacokinetic parameters for GVAX. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgvax%5D&amp;body=Drug%3A%20gvax%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gvax%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
