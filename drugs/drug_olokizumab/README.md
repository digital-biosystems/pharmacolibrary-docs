<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;olokizumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Olokizumab_Zhudenkov2026_reference&quot;,&quot;label&quot;:&quot;Zhudenkov_2026_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_olokizumab/Olokizumab_Zhudenkov2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# olokizumab

- **generic name:** olokizumab
- **ATC codes:** `L04AC23`
- **DrugBank:** [DB13127](https://go.drugbank.com/drugs/DB13127) · **PubChem:** none

## About

<p><b>Description (Wikipedia).</b> Olokizumab (OKZ), sold under the name Artlegia, is an immunosuppressive drug, used for the treatment of rheumatoid arthritis and COVID-19. It is a humanized monoclonal antibody against the interleukin-6 (IL-6). IL-6 is a cytokine that plays an important role in immune response and is implicated in the pathogenesis of many diseases. Olokizumab is the first interleukin-6 (IL-6) inhibitor approved for treatment of rheumatoid arthritis which blocks directly cytokine instead of its receptor. Olokizumab specifically binds to IL-6 at Site 3, blocking IL-6 ability to form hexameric complex. Olokizumab was developed by R-Pharm group, and was launched in 2020.</p>

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Olokizumab?oldid=1385068247">Wikipedia</a> · <a href="https://www.wikidata.org/wiki/Q7088501">Wikidata</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></p>

## Start here

> **Zhudenkov_2026_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy volunteers and adults with rheumatoid arthritis. [Run it in the simulator](drugs/drug_olokizumab/Olokizumab_Zhudenkov2026_reference.md?tab=Simulation) · [record](drugs/drug_olokizumab/Olokizumab_Zhudenkov2026_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect</sub> | [Kretsos_2014_nlmixr2lib](drugs/drug_olokizumab/Olokizumab_Kretsos2014_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Kretsos K et al., Safety and pharmacokinetics of olokizum…, Clinical pharmacology in dr… (2014) | [10.1002/cpdd.121](https://doi.org/10.1002/cpdd.121) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): F</sub> | [Zhudenkov_2026_PAGE_reference](drugs/drug_olokizumab/Olokizumab_Zhudenkov2026_reference.md) | ▶ model + simulator | 2-compartment, oral | 6 | Kirill Zhudenkov et al., Population Pharmacokinetics of Olokizum…, PAGE (2026) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:38 | 0:28 | 2/0/0 | 0/0/0 | 0/0/0 | 16,060/4,367 | einfracz / qwen3.8-27b | 3 | 2/0 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhudenkov_2026_PAGE.pdf` | Kirill Zhudenkov et al., Population Pharmacokinetics of Olokizum…, PAGE (2026) | popPK | 10 |  |  | The paper reports a full population PK model for olokizumab with explicit numeric values for ka, CL, Vc, Q, and Vp in the abstract results. |

<sub>queue written 2026-12-07 00:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Feist_2022 | irrelevant | 0 | 0 | This is a Phase III clinical efficacy study for rheumatoid arthritis that does not report pharmacokinetic disposition parameters such as clearance, volume, or half-life. |
| popPK | Kretsos_2014_2 | irrelevant | 4 | 0 | While it reports olokizumab PK parameters (t1/2, F), it lacks specific quantitative disposition parameters (CL, Vd, Q, ka) required for the extraction of a population-PK model. |
| popPK | Nasonov_2022 | irrelevant | 0 | 0 | This is a Phase III clinical efficacy study that does not report quantitative pharmacokinetic parameters (CL, V, etc.) for olokizumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bolokizumab%5D&amp;body=Drug%3A%20olokizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_olokizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 00:37 UTC</sub>
