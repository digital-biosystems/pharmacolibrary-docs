<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turoctocog alfa pegol&quot;}]"></div>

# Turoctocog alfa pegol

- **generic name:** Turoctocog alfa pegol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14738](https://go.drugbank.com/drugs/DB14738) · **PubChem:** none
- **groups:** approved, investigational

## About

**Description.** Turoctocog alfa pegol is a pegylated version of [turoctocog alfa]. Novo Nordisk's brand name Esperoct (turoctocog alfa pegol, N8-GP) was approved by the US FDA on February 19, 2019.

Fundamentally, the N8-GP moiety is identical to [turoctocog alfa], a recombinant human clotting factor VIII (rFVIII) with a truncated B-domain made from the sequence coding for 10 amino acids from the N-terminus and 11 amino acids from the C-terminus of the naturally occurring B-domain [F3685]. Turoctocog alfa is produced in Chinese hamster ovary (CHO) cells without addition of any human or animal-derived materials [F3685]. During secretion, some rFVIII molecules are cleaved at the C-terminal of the heavy chain (HC) at amino acid 720, and a monoclonal antibody binding C-terminal to this position is used in the purification process allowing isolation of the intact rFVIII [A31504]. It was developed by Novo Nordisk and approved by the US FDA on October 16, 2013 [L1104].

The essential difference between turoctocog alfa and N8-GP, however, is the specific attachment of a 40-kDa polyethylene glycol (PEG) group to a specific _O_-glycan in the truncated B-domain of the general turoctocog alfa rFVIII structure [A31506, A32069]. This modification to the general turoctocog alfa rFVIII structure makes N8-GP an extended half-life factor VIII molecule for factor VIII replacement therapy in patients with factor VIII deficiency, or hemophilia A [F3649]. As such, turoctocog alfa pegol is a valuable expansion to the drug therapies available for treating hemophilia A as it ultimately provides a less burdensome and more convenient dosing regimen for patients that is less frequent than that for turoctocog alfa.

**Indication.** Turoctocog alfa pegol is indicated for use in adults and children with hemophilia A for on-demand treatment and control of bleeding episodes, perioperative management of bleeding, and routine prophylaxis to reduce the frequency of bleeding episodes. It is not indicated for the treatment of von Willebrand disease.[L41000]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14738">DrugBank DB14738</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: units not convertible (time 'h', dosing 'IU/k…</sub> | [Rode_2018_nlmixr2lib_cyno](drugs/drug_turoctocog_alfa_pegol/TuroctocogAlfaPegol_Rode2018_nlmixr2lib_cyno.md) | — | nonlinear / manual (no model) | 0 | Rode (2018) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: units not convertible (time 'h', dosing 'IU/k…</sub> | [↳ nlmixr2lib_human](drugs/drug_turoctocog_alfa_pegol/TuroctocogAlfaPegol_Rode2018_nlmixr2lib_human.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: units not convertible (time 'h', dosing 'IU/k…</sub> | [↳ nlmixr2lib_mouse](drugs/drug_turoctocog_alfa_pegol/TuroctocogAlfaPegol_Rode2018_nlmixr2lib_mouse.md) | — | nonlinear / manual (no model) | 0 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=turoctocog_alfa_pegol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: F10 (activator), F10 (substrate), F2 (binder), F9 (activator), PROC (substrate), VWF (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 3/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 13 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturoctocog_alfa_pegol%5D&amp;body=Drug%3A%20turoctocog_alfa_pegol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turoctocog_alfa_pegol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
