<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;6-Deisopropylatrazine&quot;}]"></div>

# 6-Deisopropylatrazine

- **generic name:** 6-Deisopropylatrazine
- **T3DB:** [T3D3787](http://www.t3db.ca/toxins/T3D3787) · **PubChem:** [CID 13878](https://pubchem.ncbi.nlm.nih.gov/compound/13878)

## About

6-Deisopropylatrazine is a chlorinated degradation product of the herbicide atrazine (6-chloro-N2-ethyl-N4-isopropyl-1, 3,5-triazine-2,4-diamine). Atrazine is a herbicide of the triazine class. Atrazine is used to prevent pre and post-emergence broadleaf weeds in crops such as maize (corn) and sugarcane and on turf, such as golf courses and residential lawns. …

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3787">T3DB T3D3787</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 1007-28-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:27399">ChEBI 27399</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| 6-Deisopropylatrazine | parent | 187.63 | — | the paper | [13878](https://pubchem.ncbi.nlm.nih.gov/compound/13878) | Campbell_2016 |
| Atrazine | metabolite | 215.68 | — | the paper | — | Campbell_2016 |
| Deethylatrazine | metabolite | 201.65 | — | the paper | — | Campbell_2016 |
| Diaminochlorotriazine | metabolite | 159.59 | — | the paper | — | Campbell_2016 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Campbell_2016_human](drugs/toxin_6_deisopropylatrazine/D_6Deisopropylatrazine_Campbell2016_human.md) | — | general linear (no model) | 18 | Campbell JL et al., PBPK Model for Atrazine and Its Chlorot…, Toxicological sciences : an… (2016) | [10.1093/toxsci/kfw014](https://doi.org/10.1093/toxsci/kfw014) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ rat](drugs/toxin_6_deisopropylatrazine/D_6Deisopropylatrazine_Campbell2016_rat.md) | — | general linear (no model) | 18 |  |  |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 02:15 | 6:06 | 0/2/0 | 0/0/0 | 0/0/0 | 118,243/31,283 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Shafer_1999.pdf` | Shafer TJ et al., Effects of the chlorotriazine herbicide…, Toxicology (1999) | pd | 5 | [10.1016/s0300-483x(99)00133-x](https://doi.org/10.1016/s0300-483x(99)00133-x) | [10647918](https://www.ncbi.nlm.nih.gov/pubmed/10647918) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-06 02:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Breckenridge_2016 | relevant | 10 | 1 | The paper uses a PBPK model that simulates the kinetics of 6-deisopropylatrazine (as a component of TCT), but the specific numeric rate constants and parameter values are located in Supplementary Tables S1 and S2, which are not provided in the evidence. |
| popPK | Lin_2013 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for atrazine and its metabolites, not for 6-deisopropylatrazine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B6_deisopropylatrazine%5D&amp;body=Drug%3A%206_deisopropylatrazine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_6_deisopropylatrazine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 02:11 UTC</sub>
