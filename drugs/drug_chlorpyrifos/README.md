<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;chlorpyrifos&quot;}]"></div>

# chlorpyrifos

- **generic name:** chlorpyrifos
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| chlorpyrifos | parent | 350.575 | C9H11Cl3NO3PS | PubChem | [2730](https://pubchem.ncbi.nlm.nih.gov/compound/2730) | Anderson_2010_PAGE, Anderson_2012_PAGE |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Anderson_2010_PAGE · CL</text><circle cx="517.1" cy="30.0" r="4" fill="#ef6c00"><title>Anderson_2010_PAGE · CL: 0.86 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Anderson_2012_PAGE · CL</text><circle cx="524.0" cy="46.0" r="4" fill="#ef6c00"><title>Anderson_2012_PAGE · CL: 0.9 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Anderson_2012_PAGE · V</text><circle cx="494.0" cy="30.0" r="4" fill="#ef6c00"><title>Anderson_2012_PAGE · V: 7.39 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Anderson_2010_PAGE · V1</text><circle cx="265.2" cy="46.0" r="4" fill="#ef6c00"><title>Anderson_2010_PAGE · V1: 1.64 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Ka' 0.48 Hr ≠ Q49</sub> | [Anderson_2010_PAGE_reference](drugs/drug_chlorpyrifos/Chlorpyrifos_Anderson2010_reference.md) | — | 2-compartment (no model) | 4 | Anderson JM et al., PK modelling of organophosphorus poison…, PAGE (2010) | — |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Ka' 1.64 Hr ≠ Q49</sub> | [Anderson_2012_PAGE_reference](drugs/drug_chlorpyrifos/Chlorpyrifos_Anderson2012_reference.md) | — | parent + metabolite (no model) | 2 | Anderson JM et al., PKPD modelling of human chlorpyrifos po…, PAGE (2012) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Anderson_2012_PAGE_AChE](drugs/drug_chlorpyrifos/pd_Anderson_2012_PAGE_AChE.md) | RBC-AChE ← chlorpyrifos · indirect response — drug inhibits the production of RBC-AChE | — | Anderson JM et al., PKPD modelling of human chlorpyrifos po…, PAGE (2012) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Anderson_2012_PAGE_BChE](drugs/drug_chlorpyrifos/pd_Anderson_2012_PAGE_BChE.md) | BChE ← chlorpyrifos · indirect response — drug inhibits the production of BChE | — | Anderson JM et al., PKPD modelling of human chlorpyrifos po…, PAGE (2012) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:18 | 2:51 | 2/0/0 | 2/0/0 | 0/0/0 | 8,672/4,116 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Anderson_2010_PAGE.pdf` | Anderson JM et al., PK modelling of organophosphorus poison…, PAGE (2010) | popPK | 10 |  |  | The paper reports a population PK model for chlorpyrifos in humans with specific numeric values for Ka, Cl, Vc, Vp, and Q included in the text. |

<sub>queue written 2026-12-08 03:15 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorpyrifos%5D&amp;body=Drug%3A%20chlorpyrifos%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chlorpyrifos%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 03:17 UTC</sub>
