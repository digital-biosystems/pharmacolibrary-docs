<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gabaculine&quot;}]"></div>

# Gabaculine

- **generic name:** Gabaculine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02054](https://go.drugbank.com/drugs/DB02054) · **PubChem:** [CID 7419](https://pubchem.ncbi.nlm.nih.gov/compound/7419)
- **molar mass:** 137.136 g/mol (C7H7NO2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Gabaculine">Wikipedia</a></small></p>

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
| 2026-12-17 03:35 | 1:47 | 0/0/0 | 0/0/0 | 0/0/0 | 38,170/2,029 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 14 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Löscher_1980.pdf` | Löscher W, Comparative study of the inhibition of…, Archives internationales de… (1980) | pd | 4 |  | [7387260](https://www.ncbi.nlm.nih.gov/pubmed/7387260) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-17 03:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Allan_1977 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of gabaculine's effects on GABA uptake, binding, and metabolism in rat brain slices/mitochondria; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Felder_1976 | irrelevant | 0 | 0 | The paper concerns radiopaque contrast media (iodinated compounds) for cholecystography; gabaculine is not mentioned or studied here. |
| popPK | Gargallo-Viola_2001 | irrelevant | 0 | 0 | This paper studies two new chlorofluoroquinolones (E-4767 and E-5065), not gabaculine; gabaculine is not mentioned anywhere in the evidence. |
| popPK | Koyama_1992 | irrelevant | 0 | 0 | The paper describes a radioimmunoassay for ubenimex, not gabaculine; no pharmacokinetic parameters for gabaculine are present. |
| popPK | Lehmann_2005 | irrelevant | 0 | 0 | The study concerns AFPSiA (a GABA analogue), not gabaculine; no pharmacokinetic parameters for gabaculine are reported. |
| popPK | Li_2016 | irrelevant | 0 | 0 | Gabaculine is used only as a pharmacological tool (OAT inhibitor) in an in vitro study of endothelial cell metabolism; no pharmacokinetic parameters are reported. |
| popPK | Löscher_1980 | irrelevant | 0 | 0 | This is an in-vitro enzyme inhibition study (GABA-T IC50 values) with no pharmacokinetic disposition parameters for gabaculine. |
| popPK | Mimoto_2000 | irrelevant | 0 | 0 | The paper concerns HIV protease inhibitors (KNI-227, KNI-272, etc.), not gabaculine; no gabaculine PK data present. |
| popPK | Passananti_1992 | irrelevant | 0 | 0 | The paper studies pyrazinoylguanidine (PZG) and related compounds, not gabaculine; gabaculine is not mentioned anywhere in the evidence. |
| popPK | Proll_1982 | irrelevant | 1 | 0 | This is a neurochemistry study measuring GABA accumulation in retina after gabaculine as a GABA-T inhibitor; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for gabaculine. |
| popPK | Proll_1983 | irrelevant | 0 | 0 | Gabaculine is used only as a GABA-T inhibitor tool compound in a neuropharmacology study of rat retina; no pharmacokinetic or disposition parameters are reported. |
| popPK | Witkowski_1988 | irrelevant | 0 | 0 | Gabaculine is used only as an inhibitor of delta-amino levulinic acid synthesis in a plant biochemistry study; no pharmacokinetic parameters are reported. |
| popPK | Wood_1991 | irrelevant | 0 | 0 | This is a neuropharmacology/mechanistic study on GABA receptor regulation in synaptosomes; gabaculine is used only as a GABA-transaminase inhibitor tool drug, with no pharmacokinetic or disposition parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgabaculine%5D&amp;body=Drug%3A%20gabaculine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gabaculine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
