<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bortezomib D-mannitol&quot;}]"></div>

# Bortezomib D-mannitol

- **generic name:** Bortezomib D-mannitol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16741](https://go.drugbank.com/drugs/DB16741) · **PubChem:** none
- **molar mass:** 530.39 g/mol (C25H35BN4O8) — DrugBank
- **groups:** approved, investigational

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kreidenweiss_2008_HRP2](drugs/drug_bortezomib_d_mannitol/pd_Kreidenweiss_2008_HRP2.md) | parasite growth biomarker turnover ← bortezomib | — | Kreidenweiss A et al., Comprehensive study of proteasome inhib…, Malaria journal (2008) | [10.1186/1475-2875-7-187](https://doi.org/10.1186/1475-2875-7-187) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Otani_2024_M_protein](drugs/drug_bortezomib_d_mannitol/pd_Otani_2024_M_protein.md) | serum M-protein response biomarker turnover ← bortezomib | — | Otani Y et al., Modeling serum M-protein response for e…, CPT: pharmacometrics & syst… (2024) | [10.1002/psp4.13225](https://doi.org/10.1002/psp4.13225) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 19:01 | 3:22 | 0/0/0 | 2/0/0 | 0/0/0 | 166,309/7,389 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 271 matched, 36 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Schwartz_2004.pdf` | Schwartz R et al., Pharmacology, pharmacokinetics, and pra…, Oncology (Williston Park, N… (2004) | popPK | 5 |  | [15688598](https://pubmed.ncbi.nlm.nih.gov/15688598) | The text describes a review of bortezomib pharmacokinetics providing qualitative description of half-lives (initial &lt;10 min, terminal &gt;40 hours) but lacks specific quantitative values for clearance (CL), volume of distribution (V), or inter-compartmental clearance (Q) required for population PK modeling. |

<sub>queue written 2026-12-11 19:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adams_2004 | irrelevant | 1 | 0 | The paper is a general overview/review of bortezomib without specific quantitative pharmacokinetic parameter values (CL, V, etc.). |
| popPK | Agyin_2009 | irrelevant | 0 | 0 | The study focuses on the novel proteasome inhibitor BU-32, with bortezomib mentioned only as background/comparator without any PK data. |
| PGx | Azakir_2012 | not_relevant | 0 | 0 | The paper uses bortezomib as a mechanistic tool to test protein salvage in dysferlinopathies, not to study pharmacogenomic effects on its PK/PD parameters. |
| popPK | De_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic and efficacy properties of SF1126, with bortezomib used only as a comparator in combination studies, and reports no PK parameters for bortezomib. |
| popPK | Dy_2005 | irrelevant | 0 | 0 | The study is a Phase I trial focusing on toxicity and pharmacodynamics (proteasome inhibition) without reporting quantitative pharmacokinetic parameters (CL, V, T1/2) for bortezomib. |
| popPK | Golenkov_2009 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic monitoring of free light chains and does not report pharmacokinetic parameters for bortezomib. |
| popPK | Horton_2006 | irrelevant | 0 | 0 | This is an in vitro cytotoxicity and drug interaction study, not a pharmacokinetic study, and it reports no disposition parameters. |
| popPK | Kreidenweiss_2008 | irrelevant | 0 | 0 | The paper is an in vitro antimalarial activity study reporting IC50 values for parasite growth inhibition, not a pharmacokinetic study of bortezomib disposition parameters. |
| popPK | Kupperman_2010 | irrelevant | 0 | 0 | The study focuses on a different drug (MLN9708) where bortezomib is used only as a comparator, and no quantitative PK parameters for bortezomib are provided. |
| popPK | Lee_2011 | irrelevant | 0 | 0 | The study focuses on the antitumor activity of MLN9708 in mice, with bortezomib used only as a comparator and no quantitative PK parameters provided for it. |
| popPK | Lin_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for carfilzomib, not bortezomib_d_mannitol. |
| popPK | Lu_2006 | irrelevant | 0 | 0 | The paper focuses on drug-drug interaction potential (P450 inhibition) and in vitro metabolism, not the quantitative pharmacokinetic disposition parameters (CL, V, ka) of bortezomib. |
| PGx | Lu_2006 | not_relevant | 0 | 0 | The paper investigates drug-drug interaction potential and P450 inhibition, not pharmacogenomic effects of gene variants on PK/PD parameters. |
| popPK | Lu_2008 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study focusing on cell cycle arrest and apoptosis in cell lines, reporting no population pharmacokinetic parameters. |
| popPK | Ma_2007 | irrelevant | 0 | 0 | The paper is a Phase I clinical study focusing on dose-limiting toxicities and pharmacodynamics (proteasome inhibition), and contains no pharmacokinetic disposition parameters (CL, V, ka, etc.) for bortezomib. |
| popPK | Marx_2007 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on cell lines focusing on cellular signaling and IC50 values, not a pharmacokinetic study reporting disposition parameters like CL or V. |
| popPK | Mitsiades_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antitumor effects and does not report pharmacokinetic parameters for bortezomib. |
| popPK | Otani_2024 | irrelevant | 0 | 0 | The study models M-protein dynamics (tumor growth) rather than the pharmacokinetic parameters (CL, V, etc.) of bortezomib. |
| PGx | Panischeva_2011 | not_relevant | 2 | 5 | The paper investigates the mechanism of bortezomib's effect on drug resistance gene expression and kinase activity, rather than reporting a pharmacogenomic effect where a specific host genotype alters the PK/PD parameters of the drug itself. |
| popPK | Radhakrishnan_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and efficacy of busulfan (BU) for multiple myeloma, not bortezomib. |
| PGx | Ross_2004 | not_relevant | 0 | 0 | The text is a general review of targeted cancer therapies and does not report specific pharmacogenomic effects on the PK or PD of bortezomib d-mannitol. |
| popPK | Schwartz_2004 | relevant | 5 | 2 | The text describes a review of bortezomib pharmacokinetics providing qualitative description of half-lives (initial &lt;10 min, terminal &gt;40 hours) but lacks specific quantitative values for clearance (CL), volume of distribution (V), or inter-compartmental clearance (Q) required for population PK modeling. |
| popPK | Singh_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and efficacy of marizomib (NPI-0052), not the population-pharmacokinetics of bortezomib_d_mannitol. |
| popPK | Thudi_2011 | irrelevant | 0 | 0 | The study is a mechanistic/cell line characterization study focusing on in vitro chemosensitivity (IC50) and metastasis, with no pharmacokinetic parameter estimation for bortezomib. |
| PGx | Uttamsingh_2005 | not_relevant | 0 | 0 | The paper identifies which P450 isoforms (CYP3A4, CYP2C19) are responsible for bortezomib metabolism but does not analyze the impact of specific genetic variants/polymorphisms on these PK parameters. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | This is a review of natural products as kinase inhibitors in lung cancer and does not report pharmacokinetic parameters for bortezomib_d_mannitol. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is a review of proteasome inhibitors and does not provide specific quantitative PK parameter values for bortezomib in the provided text. |
| popPK | Yang_2006 | irrelevant | 0 | 0 | The paper reports pharmacodynamic effects and clinical outcomes but does not contain quantitative pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Yerlikaya_2008 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity (IC50) in cell lines, reporting no pharmacokinetic parameters. |
| popPK | Zhang_2020 | irrelevant | 1 | 0 | The study focuses on pharmacodynamic modeling using "mean temporal profiles" extracted from literature rather than reporting original quantitative population PK parameter estimates (CL, V, Q) in the provided evidence. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of fludarabine and busulfan in hematopoietic stem cell transplantation, but does not mention or provide data for bortezomib. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbortezomib_d_mannitol%5D&amp;body=Drug%3A%20bortezomib_d_mannitol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bortezomib_d_mannitol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
