<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;cysteamine&quot;}]"></div>

# cysteamine

- **generic name:** cysteamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00847](https://go.drugbank.com/drugs/DB00847) · **PubChem:** [CID 6058](https://pubchem.ncbi.nlm.nih.gov/compound/6058)
- **molar mass:** 77.149 g/mol (C2H7NS) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Cystinosis is a rare disease caused by mutations in the CTNS gene that encodes for cystinosin, a protein responsible for transporting cystine out of the cell lysosome. A defect in cystinosin function is followed by cystine accumulation throughout the body, especially the eyes and kidneys.[A218721]

Several preparations of cysteamine exist for the treatment of cystinosis manifestations, some in capsule form, and others in ophthalmic solution form.[L15606,L15616] In particular, cystine deposits on the eye can cause significant discomfort throughout the day and require frequent treatment with eye drops, typically every waking hour.[L15611]

On August 25th 2020, the first ophthalmic solution for cystinosis requiring only 4 daily treatments was granted FDA approval.[L15606]  Cysteamine eye drops are a practical and effective option for those affected by ocular cystinosis. Marketed by Recordati Rare Diseases Inc., CYSTADROPS® reduce the burden of multiple frequent medications normally administered to those with cystinosis.[L15601]

**Indication.** The bitartrate salt of cysteamine is used for the oral treatment of nephropathic cystinosis and cystinuria in adults and in children aged ≥6 years [L15616]. The hydrochloride salt, formulated as ophthalmic drops, is indicated for the treatment of corneal cystine crystal accumulation in patients with cystinosis [L15601, L15606]. Approved by the EMA for the treatment of corneal cystine crystal accumulation in adults and in children aged ≥6 months with cystinosis [L54181]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00847">DrugBank DB00847</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cysteamine | parent | 77.149 | C2H7NS | DrugBank | [6058](https://pubchem.ncbi.nlm.nih.gov/compound/6058) | Belldina_2003, Berends_2021 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect</sub> | [Belldina_2003_nlmixr2lib](drugs/drug_cysteamine/Cysteamine_Belldina2003_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Belldina EB et al., Steady-state pharmacokinetics and pharm…, British journal of clinical… (2003) | [10.1046/j.1365-2125.2003.01927.x](https://doi.org/10.1046/j.1365-2125.2003.01927.x) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [Berends_2021_nlmixr2lib](drugs/drug_cysteamine/Cysteamine_Berends2021_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Berends CL et al., A novel sustained-release cysteamine bi…, Pharmacology research & per… (2021) | [10.1002/prp2.739](https://doi.org/10.1002/prp2.739) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cysteamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: Cystine (cleavage), MPO (substrate), NPY2R (other/unknown), SST (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 2/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 22 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcysteamine%5D&amp;body=Drug%3A%20cysteamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cysteamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
