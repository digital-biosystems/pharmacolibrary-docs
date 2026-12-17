<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Quinalizarin&quot;}]"></div>

# Quinalizarin

- **generic name:** Quinalizarin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB08660](https://go.drugbank.com/drugs/DB08660) · **PubChem:** [CID 5004](https://pubchem.ncbi.nlm.nih.gov/compound/5004)
- **molar mass:** 272.2097 g/mol (C14H8O6) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Quinalizarin">Wikipedia</a></small></p>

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
| 2026-12-16 13:07 | 0:35 | 0/0/0 | 0/0/0 | 0/0/0 | 17,382/340 | einfracz / qwen4.0-35b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hong_1998.pdf` | Hong H et al., Identification of HIV-1 integrase inhib…, Antiviral chemistry & chemo… (1998) | pd | 4 | [10.1177/095632029800900602](https://doi.org/10.1177/095632029800900602) | [9865384](https://www.ncbi.nlm.nih.gov/pubmed/9865384) | metadata signals extractable PD data (IC50) |
| `Zaman_2016.pdf` | Zaman MS et al., Protein kinase CK2 regulates metal toxi…, Metallomics : integrated bi… (2016) | pd | 4 | [10.1039/c5mt00260e](https://doi.org/10.1039/c5mt00260e) | [26623569](https://www.ncbi.nlm.nih.gov/pubmed/26623569) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-16 13:07 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barnard_1992 | irrelevant | 0 | 0 | In-vitro antiviral activity study reporting only EC50 values against HCMV, with no pharmacokinetic disposition parameters for quinalizarin. |
| popPK | Chatterjee_2023 | irrelevant | 0 | 0 | In vitro/in silico coordination chemistry and anticancer activity study of a CuII-quinalizarin complex with no pharmacokinetic disposition parameters. |
| popPK | Hong_1998 | irrelevant | 0 | 0 | no_text gate: only 80 chars of text extracted (&lt; 400) |
| popPK | Jinsart_1992 | irrelevant | 0 | 0 | In vitro enzyme inhibition study reporting only IC50 values for quinalizarin, with no pharmacokinetic disposition parameters. |
| popPK | Liu_2017 | irrelevant | 0 | 0 | In-vitro cytotoxicity/apoptosis study in gastric cancer cell lines reporting only IC50 values, with no pharmacokinetic disposition parameters. |
| popPK | Sliwoski_2014 | irrelevant | 0 | 0 | This is a review of computational drug discovery methods with no pharmacokinetic study or quantitative disposition parameters for quinalizarin. |
| popPK | Taha_2026 | irrelevant | 0 | 0 | In vitro nanoparticle formulation and cytotoxicity study with no pharmacokinetic disposition parameters for quinalizarin. |
| popPK | Tran_2021 | irrelevant | 0 | 0 | Quinalizarin is only used as a CK2 inhibitor tool in an in-vitro adipocyte differentiation study, with no pharmacokinetic parameters reported. |
| popPK | Zaman_2016 | irrelevant | 0 | 0 | Quinalizarin is used only as a CK2 inhibitor in an in-vitro metal-toxicity study, with no pharmacokinetic parameters reported. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | In-vitro cell-proliferation/mechanism study of quinalizarin with icotinib; no pharmacokinetic disposition parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquinalizarin%5D&amp;body=Drug%3A%20quinalizarin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_quinalizarin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
