<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Synthetic toxins&quot;,&quot;href&quot;:&quot;toxins/SYN.md&quot;},{&quot;label&quot;:&quot;Hexestrol&quot;}]"></div>

# Hexestrol

- **generic name:** Hexestrol
- **T3DB:** [T3D4740](http://www.t3db.ca/toxins/T3D4740) · **DrugBank:** [DB08959](https://go.drugbank.com/drugs/DB08959) · **PubChem:** none
- **groups:** approved, withdrawn

## About

A synthetic estrogen that has been used as a hormonal antineoplastic agent.

- **Category:** Synthetic Toxin
- **Sources and uses:** Hexestrol is a synthetic estrogen that has been used as a hormonal antineoplastic agent.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4740">T3DB T3D4740</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 84-16-2</small></p>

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
| 2026-12-07 18:39 | 2:13 | 0/0/0 | 0/0/0 | 0/0/0 | 25,739/1,383 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bergmann_1994 | irrelevant | 2 | 5 | The paper studies oxohexestrol derivatives (metabolites/analogues) for imaging, not the parent substance hexestrol's toxicokinetic parameters. |
| popPK | CARAYON-GENTIL_1947 | irrelevant | 0 | 0 | no_text gate: only 130 chars of text extracted (&lt; 400) |
| PGx | Cavalieri_2014 | not_relevant | 0 | 0 | The paper discusses the carcinogenic mechanism of estrogens and SNPs in ovarian cancer risk, but does not report pharmacokinetic or pharmacodynamic parameters for hexestrol. |
| popPK | Endo_2009 | irrelevant | 0 | 0 | Hexestrol is used solely as an inhibitory agent to characterize the enzyme AKR1B13, with no toxicokinetic parameters for hexestrol reported. |
| popPK | Goldzieher_1982 | irrelevant | 0 | 0 | no_text gate: only 57 chars of text extracted (&lt; 400) |
| popPK | Heitzman_1983 | irrelevant | 0 | 0 | The paper is a review discussing general principles of anabolic agents and does not report specific quantitative kinetic parameters (e.g., half-life, clearance values) for hexestrol. |
| popPK | Ishikura_2006 | irrelevant | 0 | 0 | Hexestrol is only mentioned as an inhibitor of an enzyme and no toxicokinetic parameters are provided. |
| popPK | Jansen_1985 | irrelevant | 0 | 0 | The paper is a residue monitoring study in cattle that reports only detection frequencies (percentages) and does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for hexestrol. |
| popPK | Kamata_2018 | irrelevant | 0 | 0 | The paper reports CAR agonistic potency (receptor binding/activity) of hexestrol, not quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Kuiper_1997 | irrelevant | 0 | 0 | The paper reports ligand binding affinity (Kd/IC50) for receptor binding, which is a receptor interaction parameter, not a toxicokinetic parameter (absorption, distribution, metabolism, excretion) for hexestrol. |
| popPK | Takeuchi_1981 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | White_1987 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | von_1984 | irrelevant | 0 | 0 | The paper focuses on the receptor binding affinity and tumor inhibitory activity of 2-phenylindole derivatives, using hexestrol only as a comparator for relative binding affinity (RBA), without providing any toxicokinetic parameters (half-life, clearance, etc.) for hexestrol. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhexestrol%5D&amp;body=Drug%3A%20hexestrol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_hexestrol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
