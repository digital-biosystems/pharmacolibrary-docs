<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;rozanolixizumab&quot;}]"></div>

# rozanolixizumab

- **generic name:** rozanolixizumab
- **ATC codes:** `L04AG16`, `L04AL02`
- **DrugBank:** [DB14919](https://go.drugbank.com/drugs/DB14919) · **PubChem:** none
- **groups:** approved, investigational

## About

Rozanolixizumab is a monoclonal antibody used to treat myasthenia gravis. It is given by subcutaneous injection. It is authorized in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q120491843](https://www.wikidata.org/wiki/Q120491843), [Wikipedia](https://en.wikipedia.org/wiki/Rozanolixizumab?oldid=1364115473) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.30).">human + animal</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Lledo-Garcia_2022_reference](drugs/drug_rozanolixizumab/Rozanolixizumab_LledoGarcia2022_reference.md) | — | 1-compartment (no model) | 6 | Lledo-Garcia R et al., Pharmacokinetic-pharmacodynamic modelli…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12739](https://doi.org/10.1002/psp4.12739) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.30).">human + animal</span> | [Lledo-Garcia_2022_IgG](drugs/drug_rozanolixizumab/pd_Lledo_Garcia_2022_IgG.md) | IgG ← rozanolixizumab · indirect response — drug stimulates the loss of IgG | — | Lledo-Garcia R et al., Pharmacokinetic-pharmacodynamic modelli…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12739](https://doi.org/10.1002/psp4.12739) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [LledoGarcia_2026_PAGE_IgG](drugs/drug_rozanolixizumab/pd_LledoGarcia_2026_PAGE_IgG.md) | IgG ← rozanolixizumab · indirect response — drug inhibits the production of IgG | — | Rocio Lledo Garcia et al., MODEL-INFORMED FIXED DOSING OF ROZANOLI…, PAGE (2026) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:48 | 0:25 | 0/1/0 | 2/0/0 | 0/0/0 | 9,737/4,579 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 1 matched, 1 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `LledoGarcia_2026_PAGE.pdf` | Rocio Lledo Garcia et al., MODEL-INFORMED FIXED DOSING OF ROZANOLI…, PAGE (2026) | popPK | 9 |  |  | The paper describes a population PK model for rozanolixizumab but the evidence text only provides qualitative trends (e.g., % changes in Cmax/AUC) and model descriptions without specific numeric parameter estimates (CL, V, ka) which are likely in the full article or supplementary material. |

<sub>queue written 2026-12-07 00:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | LledoGarcia_2026_PAGE | relevant | 9 | 2 | The paper describes a population PK model for rozanolixizumab but the evidence text only provides qualitative trends (e.g., % changes in Cmax/AUC) and model descriptions without specific numeric parameter estimates (CL, V, ka) which are likely in the full article or supplementary material. |
| popPK | Menshykau_2026_PAGE | relevant | 6 | 1 | The paper describes a PBPK-PD model for rozanolixizumab PK, but the specific quantitative parameter values (CL, V, etc.) are not present in the provided text, which contains only model descriptions and simulation outcomes. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brozanolixizumab%5D&amp;body=Drug%3A%20rozanolixizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rozanolixizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 00:25 UTC</sub>
