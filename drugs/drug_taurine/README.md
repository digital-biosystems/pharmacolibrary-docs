<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Taurine&quot;}]"></div>

# Taurine

- **generic name:** Taurine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01956](https://go.drugbank.com/drugs/DB01956) · **PubChem:** [CID 1123](https://pubchem.ncbi.nlm.nih.gov/compound/1123)
- **molar mass:** 125.147 g/mol (C2H7NO3S) — DrugBank
- **groups:** approved, investigational, nutraceutical

## About

**Description.** Taurine, whose chemical name is 2-aminoethanesulfonic acid, is one of the most abundant amino acids in several organs. It plays important role in essential biological processes.[A31396] This conditional amino acid can be either be manufactured by the body or obtained in the diet mainly by the consumption of fish and meat.[L1058] The supplements containing taurine were FDA approved by 1984 and they are hypertonic injections composed by cristalline amino acids.[FDA label]

**Indication.** The use of diet supplements containing taurine is indicated for the nutritional support of infants and young pediatric patients requiring total parenteral nutrition via central or peripheral routes. The usage of diet supplements containing taurine prevents nitrogen and weight loss or to treat negative nitrogen balance in pediatric patients where the alimentary tract cannot be done through oral, gastrostomy or jejunostomy administration, there is impaired gastrointestinal absorption or protein requirements are substantially increased.[FDA label]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01956">DrugBank DB01956</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| taurine | parent | 125.147 | C2H7NO3S | DrugBank | [1123](https://pubchem.ncbi.nlm.nih.gov/compound/1123) | CatalanLatorre_2018 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no typical clearance and central volume in mo…</sub> | [CatalanLatorre_2018_nlmixr2lib_rat](drugs/drug_taurine/Taurine_CatalanLatorre2018_nlmixr2lib_rat.md) | — | nonlinear / manual (no model) | 4 | Catalán-Latorre A et al., A preclinical study to model taurine ph…, The British journal of nutr… (2018) | [10.1017/s0007114518000156](https://doi.org/10.1017/s0007114518000156) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=taurine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` substrate | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: BAAT (substrate), GABBR1 (target), GABRA1 (target), GLRA1 (target), GLRA2 (target), GLRA3 (target), GLRB (target), GRIN2B (inhibitor), SLC36A1 (substrate), SLC6A6 (substrate), TGM6 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 1/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 496 matched, 116 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btaurine%5D&amp;body=Drug%3A%20taurine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_taurine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
