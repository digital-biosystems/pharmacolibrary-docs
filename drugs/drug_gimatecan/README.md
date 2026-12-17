<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gimatecan&quot;}]"></div>

# Gimatecan

- **generic name:** Gimatecan
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06721](https://go.drugbank.com/drugs/DB06721) · **PubChem:** none
- **molar mass:** 447.491 g/mol (C25H25N3O5) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Paxson_2023_IC50](drugs/drug_gimatecan/pd_Paxson_2023_IC50.md) | cell viability (survival) of DU145WT and DU145J7 prostate cancer cells ← gimatecan · direct sigmoid Emax (Hill) effect | — | Paxson AI et al., Phenotype plasticity and altered sensit…, Frontiers in cell and devel… (2023) | [10.3389/fcell.2023.1285372](https://doi.org/10.3389/fcell.2023.1285372) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=gimatecan).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: TOP1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 11:16 | 9:19 | 0/0/0 | 1/0/0 | 0/0/0 | 104,318/21,383 | einfracz / kimi-k3.1-pro | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 18 returned
- **screened:** 4  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Frapolli_2010.pdf` | Frapolli R et al., Clinical pharmacokinetics of the new or…, European journal of cancer… (2010) | popPK | 8 | [10.1016/j.ejca.2009.11.006](https://doi.org/10.1016/j.ejca.2009.11.006) | [20007015](https://pubmed.ncbi.nlm.nih.gov/20007015) | Human phase I oral gimatecan PK study reporting numeric AUC and half-life values, but no clearance, volume, or compartmental/population model parameters are provided in the evidence. |
| `Zhu_2009.pdf` | Zhu AX et al., Phase I and pharmacokinetic study of gi…, Clinical cancer research :… (2009) | popPK | 6 | [10.1158/1078-0432.CCR-08-1024](https://doi.org/10.1158/1078-0432.CCR-08-1024) | [19118068](https://pubmed.ncbi.nlm.nih.gov/19118068) | Human phase I PK study of oral gimatecan reporting a numeric half-life and plasma concentrations, but no clearance, volume, or compartmental/population-PK parameter values are provided. |

<sub>queue written 2026-12-16 11:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Carballeira_2019 | irrelevant | 0 | 0 | This is an in-vitro antileishmanial fatty-acid synthesis study; gimatecan (GMT) is only a topoisomerase assay comparator and no gimatecan PK parameters are reported. |
| popPK | Frapolli_2010 | relevant | 8 | 4 | Human phase I oral gimatecan PK study reporting numeric AUC and half-life values, but no clearance, volume, or compartmental/population model parameters are provided in the evidence. |
| popPK | Marchetti_2007 | irrelevant | 0 | 0 | In vitro transporter substrate study in cell lines and membrane vesicles with no quantitative in vivo disposition or population-PK parameters for gimatecan. |
| PGx | Marchetti_2007 | not_relevant | 2 | 3 | In vitro transporter expression/substrate study of gimatecan, not a pharmacogenomic genotype/phenotype effect on a clinical PK or PD parameter. |
| popPK | Oostendorp_2009 | irrelevant | 1 | 0 | In vitro OATP1B1 transport study of gimatecan with no quantitative disposition parameters (CL, V, Q, ka, or compartmental model) reported. |
| PGx | Oostendorp_2009 | not_relevant | 2 | 1 | In vitro OATP1B1 transport/inhibition study; only speculates that OATP1B1 polymorphisms could affect gimatecan PK, with no genotype-linked PK/PD data. |
| popPK | Paxson_2023 | irrelevant | 0 | 0 | In-vitro cytotoxicity screening in prostate cancer cell lines reporting only IC50 values for gimatecan, with no pharmacokinetic disposition parameters. |
| popPK | Pratesi_2004 | irrelevant | 2 | 0 | Review-style overview of gimatecan's preclinical and clinical profile mentioning favorable pharmacokinetics and long half-life but reporting no quantitative disposition parameter values. |
| popPK | Teicher_2008 | irrelevant | 0 | 0 | Review of next-generation topoisomerase I inhibitors with no original quantitative gimatecan pharmacokinetic parameters. |
| popPK | Zhao_2016 | irrelevant | 0 | 0 | This is an in vitro and mouse xenograft antitumor efficacy study of gimatecan with no pharmacokinetic disposition parameters or model reported. |
| popPK | Zhu_2009 | relevant | 6 | 3 | Human phase I PK study of oral gimatecan reporting a numeric half-life and plasma concentrations, but no clearance, volume, or compartmental/population-PK parameter values are provided. |
| popPK | Zuco_2010 | irrelevant | 0 | 0 | The study concerns namitecan (ST1968) efficacy and cellular pharmacokinetics, with gimatecan mentioned only as a comparator and no quantitative gimatecan disposition parameters provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgimatecan%5D&amp;body=Drug%3A%20gimatecan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gimatecan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
