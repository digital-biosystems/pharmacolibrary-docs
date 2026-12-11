<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Otelixizumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Otelixizumab_Wiczling2010_reference&quot;,&quot;label&quot;:&quot;Wiczling_2010_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_otelixizumab/Otelixizumab_Wiczling2010_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Otelixizumab

- **generic name:** Otelixizumab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05496](https://go.drugbank.com/drugs/DB05496) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Otelixizumab is a monoclonal antibody that binds to a receptor found on all T cells called CD3, which is involved in normal T cell signaling. Otelixizumab is believed to inhibit the function of autoreactive T cells, which are important in propagating autoimmune diseases, while inducing regulatory T cell pathways that promote immunological tolerance and inhibit autoreactive disease activity. Tolerx is developing otelixizumab to treat patients with type 1 diabetes, psoriasis and other autoimmune diseases such as rheumatoid arthritis.

**Indication.** Investigated for use/treatment in diabetes mellitus type 1, pediatric indications, and psoriasis and psoriatic disorders.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB05496">DrugBank DB05496</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Wiczling_2010_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> subjects with diabetes and psoriasis. [Run it in the simulator](drugs/drug_otelixizumab/Otelixizumab_Wiczling2010_reference.md?tab=Simulation) · [record](drugs/drug_otelixizumab/Otelixizumab_Wiczling2010_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Wiczling_2010_PAGE_reference](drugs/drug_otelixizumab/Otelixizumab_Wiczling2010_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Paweł Wiczling et al., Pharmacokinetics and Pharmacodynamics o…, PAGE (2010) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Mezzalana_2014_PAGE_reference](drugs/drug_otelixizumab/Otelixizumab_Mezzalana2014_reference.md) | — | 1-compartment (no model) | 0 | E. Mezzalana et al., A Target-Mediated Drug Disposition mode…, PAGE (2014) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Mezzalana_2013_PAGE_CD4](drugs/drug_otelixizumab/pd_Mezzalana_2013_PAGE_CD4.md) | CD4+ T lymphocytes ← Otelixizumab · indirect response — drug inhibits the production of CD4+ T lymphocytes | — | E. Mezzalana et al., A Target-Mediated Drug Disposition mode…, PAGE (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Mezzalana_2013_PAGE_CD8](drugs/drug_otelixizumab/pd_Mezzalana_2013_PAGE_CD8.md) | CD8+ T lymphocytes ← Otelixizumab · indirect response — drug inhibits the production of CD8+ T lymphocytes | — | E. Mezzalana et al., A Target-Mediated Drug Disposition mode…, PAGE (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Mezzalana_2014_PAGE_TCR_CD3](drugs/drug_otelixizumab/pd_Mezzalana_2014_PAGE_TCR_CD3.md) | TCR/CD3 engagement ← Otelixizumab · target-mediated drug disposition | — | E. Mezzalana et al., A Target-Mediated Drug Disposition mode…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wiczling_2010_PAGE_CD3_TCR_CD4](drugs/drug_otelixizumab/pd_Wiczling_2010_PAGE_CD3_TCR_CD4.md) | Unbound CD3/TCR (CD4+) ← otelixizumab · direct Emax (saturable) effect | — | Paweł Wiczling et al., Pharmacokinetics and Pharmacodynamics o…, PAGE (2010) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wiczling_2010_PAGE_CD3_TCR_CD8](drugs/drug_otelixizumab/pd_Wiczling_2010_PAGE_CD3_TCR_CD8.md) | Unbound CD3/TCR (CD8+) ← otelixizumab · direct Emax (saturable) effect | — | Paweł Wiczling et al., Pharmacokinetics and Pharmacodynamics o…, PAGE (2010) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wiczling_2010_PAGE_CD4](drugs/drug_otelixizumab/pd_Wiczling_2010_PAGE_CD4.md) | CD4+ T cells ← otelixizumab · indirect response — drug inhibits the production of CD4+ T cells | model (no simulator) | Paweł Wiczling et al., Pharmacokinetics and Pharmacodynamics o…, PAGE (2010) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wiczling_2010_PAGE_CD8](drugs/drug_otelixizumab/pd_Wiczling_2010_PAGE_CD8.md) | CD8+ T cells ← otelixizumab · indirect response — drug inhibits the production of CD8+ T cells | model (no simulator) | Paweł Wiczling et al., Pharmacokinetics and Pharmacodynamics o…, PAGE (2010) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:44 | 0:41 | 1/1/0 | 7/0/0 | 0/0/0 | 13,466/6,352 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wiczling_2010_PAGE.pdf` | Paweł Wiczling et al., Pharmacokinetics and Pharmacodynamics o…, PAGE (2010) | popPK | 10 |  |  | The paper reports quantitative population PK parameters including volume of distribution (12.8 L), half-life (0.52 day), and Km (1.06 µg/ml) for otelixizumab in human subjects. |

<sub>queue written 2026-12-08 03:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Mezzalana_2012_PAGE | irrelevant | 3 | 0 | The paper describes a mechanistic Target-Mediated Drug Disposition (TMDD) model and notes that the general model was unstable, with no quantitative PK parameters (CL, V, etc.) reported in the evidence. |
| popPK | Mezzalana_2013_PAGE | relevant | 10 | 2 | The paper describes a quantitative TMDD model for otelixizumab but the specific numeric parameter estimates are not provided in the evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Botelixizumab%5D&amp;body=Drug%3A%20otelixizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_otelixizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 03:43 UTC</sub>
