<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Quercetin&quot;}]"></div>

# Quercetin

- **generic name:** Quercetin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04216](https://go.drugbank.com/drugs/DB04216) · **PubChem:** [CID 5280343](https://pubchem.ncbi.nlm.nih.gov/compound/5280343)
- **molar mass:** 302.2357 g/mol (C15H10O7) — DrugBank
- **groups:** investigational

## About

**Description.** Quercetin is a flavonol widely distributed in plants. It is an antioxidant, like many other phenolic heterocyclic compounds. Glycosylated forms include RUTIN and quercetrin.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB04216">DrugBank DB04216</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| quercetin | parent | 302.236 | C15H10O7 | DrugBank | [5280343](https://pubchem.ncbi.nlm.nih.gov/compound/5280343) | DominguezMore_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2</sub> | [DominguezMore_2024_nlmixr2lib_rabbit](drugs/drug_quercetin/Quercetin_DominguezMore2024_nlmixr2lib_rabbit.md) | — | nonlinear / manual (no model) | 0 | DominguezMore (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=quercetin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor, `ABCC2` inducer, `ABCG2` inhibitor, `SLCO2B1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` unknown | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCC1` inducer/inhibitor, `ABCG2` inhibitor | DrugBank actor |
| distribution | lung | `ABCC1` inducer/inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | liver | `CYP1A2` inhibitor, `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inhibitor, `CYP2D6` inhibitor, `CYP2E1` inhibitor, `CYP3A4` inhibitor, `SLCO1B1` inhibitor, `SLCO2B1` inhibitor | DrugBank actor |
| metabolism | lung | `CYP1B1` unknown | DrugBank actor |
| metabolism | skin | `CYP1B1` unknown | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor, `ABCC2` inducer | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCC2` inducer, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ACTB (unknown), AHR (unknown), ATP5F1A (unknown), ATP5F1B (unknown), ATP5F1C (unknown), CBR1 (unknown), CEBPB (inhibitor), CSNK2A1 (unknown), CSNK2B (unknown), EIF3F (unknown), ESR1 (unknown), ESR2 (unknown), HCK (unknown), HIBCH (unknown), HSP90AA1 (unknown), HSPA2 (unknown), LPCAT1 (inhibitor), LPCAT2 (inhibitor), NQO2 (inhibitor), NR1I2 (activator), PIK3CG (unknown), PIM1 (unknown), RUVBL2 (unknown), SF3B3 (unknown), SHBG (unknown), SLC16A1 (inhibitor), SLC16A7 (inhibitor), STAT3 (inhibitor), STK17B (unknown), UBA1 (unknown), UGT3A1 (unknown).</sub>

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

- **PubMed hits:** 3674 matched, 107 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquercetin%5D&amp;body=Drug%3A%20quercetin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_quercetin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
