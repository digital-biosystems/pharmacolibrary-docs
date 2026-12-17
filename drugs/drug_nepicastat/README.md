<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nepicastat&quot;}]"></div>

# Nepicastat

- **generic name:** Nepicastat
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12979](https://go.drugbank.com/drugs/DB12979) · **PubChem:** [CID 9796181](https://pubchem.ncbi.nlm.nih.gov/compound/9796181)
- **molar mass:** 295.35 g/mol (C14H15F2N3S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Nepicastat">Wikipedia</a></small></p>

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
| 2026-12-17 03:45 | 1:39 | 0/0/0 | 0/0/0 | 0/0/0 | 29,397/1,290 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Stanley_1997.pdf` | Stanley WC et al., Catecholamine modulatory effects of nep…, British journal of pharmaco… (1997) | pd | 5 | [10.1038/sj.bjp.0701315](https://doi.org/10.1038/sj.bjp.0701315) | [9283721](https://www.ncbi.nlm.nih.gov/pubmed/9283721) | metadata signals extractable PD data (IC50) |
| `Bonifácio_2015.pdf` | Bonifácio MJ et al., Characterization of the interaction of…, European journal of pharmac… (2015) | pd | 4 | [10.1016/j.ejphar.2015.01.034](https://doi.org/10.1016/j.ejphar.2015.01.034) | [25641750](https://www.ncbi.nlm.nih.gov/pubmed/25641750) | metadata signals extractable PD data (IC50) |
| `Hegde_1998.pdf` | Hegde SS et al., Dopamine-beta-hydroxylase inhibition: a…, Current pharmaceutical desi… (1998) | pd | 4 |  | [10197057](https://www.ncbi.nlm.nih.gov/pubmed/10197057) | metadata signals extractable PD data (IC50) |
| `Bicker_2018.pdf` | Bicker J et al., In vitro assessment of the interactions…, European journal of pharmac… (2018) | pgx | 7 | [10.1016/j.ejps.2018.02.006](https://doi.org/10.1016/j.ejps.2018.02.006) | [29428540](https://www.ncbi.nlm.nih.gov/pubmed/29428540) | metadata signals extractable PGX data (ABCG2, PK/PD-context) |

<sub>queue written 2026-12-17 03:45 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bicker_2018 | irrelevant | 1 | 0 | This is an in vitro transporter interaction study (MDCK cell permeability/efflux assays) reporting IC50 and permeability values, not in vivo pharmacokinetic disposition parameters such as clearance, volume of distribution, or compartmental model parameters for nepicastat. |
| PGx | Bicker_2018 | not_relevant | 0 | 0 | The paper studies nepicastat's interaction with efflux transporters (P-gp/BCRP) in vitro but reports no pharmacogenomic effect—no gene variant, genotype, or phenotype is examined in relation to any PK or PD parameter of nepicastat. |
| popPK | Bonifácio_2015 | irrelevant | 1 | 0 | This is an enzyme kinetic/inhibition study of nepicastat as a comparator DBH inhibitor; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for nepicastat. |
| popPK | Hegde_1998 | irrelevant | 1 | 0 | This is a review/commentary on DBH inhibition for CHF; no quantitative PK parameters (CL, V, Q, ka, half-life) for nepicastat are reported anywhere in the evidence. |
| popPK | Loureiro_2015 | irrelevant | 2 | 1 | Nepicastat is only a comparator drug; the study focuses on etamicastat's brain penetration and P-gp efflux, and no quantitative PK parameter values for nepicastat are reported in the provided evidence. |
| popPK | Manvich_2013 | irrelevant | 0 | 0 | This is a drug discrimination/behavioral pharmacology study examining nepicastat's effect on cocaine stimulus effects in rats; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Stanley_1997 | irrelevant | 1 | 0 | This is a pharmacodynamic/pharmacology study reporting IC50 values and tissue catecholamine changes, with no quantitative PK disposition parameters (CL, V, Q, ka, half-life) for nepicastat. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnepicastat%5D&amp;body=Drug%3A%20nepicastat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nepicastat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
