<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Telcagepant&quot;}]"></div>

# Telcagepant

- **generic name:** Telcagepant
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12228](https://go.drugbank.com/drugs/DB12228) · **PubChem:** [CID 11319053](https://pubchem.ncbi.nlm.nih.gov/compound/11319053)
- **molar mass:** 566.523 g/mol (C26H27F5N6O3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Telcagepant">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sinclair_2010_DBF](drugs/drug_telcagepant/pd_Sinclair_2010_DBF.md) | capsaicin-induced increase in dermal blood flow ← telcagepant · direct Emax (saturable) effect | — | Sinclair SR et al., Inhibition of capsaicin-induced increas…, British journal of clinical… (2010) | [10.1111/j.1365-2125.2009.03543.x](https://doi.org/10.1111/j.1365-2125.2009.03543.x) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=telcagepant).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CALCRL (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 15:24 | 8:39 | 0/0/0 | 1/0/0 | 0/0/0 | 128,214/5,729 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 23 matched, 23 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Han_2010_2.pdf` | Han TH et al., Single- and multiple-dose pharmacokinet…, Journal of clinical pharmac… (2010) | popPK | 8 | [10.1177/0091270010361741](https://doi.org/10.1177/0091270010361741) | [20173082](https://pubmed.ncbi.nlm.nih.gov/20173082) | The paper reports PK parameters for telcagepant in humans, but the evidence only provides qualitative descriptions and approximate values (Tmax, t1/2) without specific numeric values for clearance, volume, or rate constants. |

<sub>queue written 2026-12-15 15:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bohn_2017 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of CGRP receptor activity in transgenic mice, not a pharmacokinetic study, and reports no disposition parameters for telcagepant. |
| popPK | Chan_2010 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of telcagepant's effect on coronary arteries, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Chan_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for GDC-0334 (RG6174), not telcagepant. |
| popPK | Connor_2009 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for migraine treatment and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Depré_2013 | irrelevant | 1 | 0 | The study focuses on hemodynamic interactions and reports pharmacokinetic parameters (AUC, Cmax) only for the co-administered drug sumatriptan, not for telcagepant. |
| popPK | Grände_2014 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasodilator responses in isolated arteries, not a pharmacokinetic study reporting disposition parameters for telcagepant. |
| PGx | Grände_2014 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effects of telcagepant on isolated arteries but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Han_2010 | relevant | 9 | 4 | The paper reports quantitative PK parameters (half-life, Tmax, dose proportionality slopes) for telcagepant in humans, but specific numeric values for clearance and volume of distribution are contained in Tables 1-4 which are not fully provided in the evidence text. |
| popPK | Han_2010_2 | relevant | 8 | 2 | The paper reports PK parameters for telcagepant in humans, but the evidence only provides qualitative descriptions and approximate values (Tmax, t1/2) without specific numeric values for clearance, volume, or rate constants. |
| popPK | Hougaard_2015 | irrelevant | 0 | 0 | The paper is a review of dose-response curves for efficacy and tolerability, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Koth_2010 | irrelevant | 0 | 0 | The paper is a structural biology study on the CGRP receptor ectodomain and reports binding affinities (Kd/IC50) for telcagepant, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Li_2015 | irrelevant | 0 | 0 | The study focuses on the PK/PD of MK-3207, using telcagepant only as a reference for clinical efficacy data, and does not report quantitative PK parameters for telcagepant. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response modeling of ubrogepant, with telcagepant mentioned only as a discontinued comparator in the introduction. |
| popPK | Sinclair_2010 | irrelevant | 2 | 0 | The study reports pharmacodynamic data (dermal blood flow) and sparse plasma concentration time-points, but does not report quantitative pharmacokinetic disposition parameters (CL, V, ka, t1/2) or a PK model. |
| popPK | Tfelt-Hansen_2011 | irrelevant | 0 | 0 | The paper is a clinical review of dose-response curves for efficacy and adverse events, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for telcagepant. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btelcagepant%5D&amp;body=Drug%3A%20telcagepant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_telcagepant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
