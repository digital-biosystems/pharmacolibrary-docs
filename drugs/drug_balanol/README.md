<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Balanol&quot;}]"></div>

# Balanol

- **generic name:** Balanol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04098](https://go.drugbank.com/drugs/DB04098) · **PubChem:** [CID 44308490](https://pubchem.ncbi.nlm.nih.gov/compound/44308490)
- **molar mass:** 550.5134 g/mol (C28H26N2O10) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Balanol">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.80).">rat</span> | [Gustafsson_1999_pCREB](drugs/drug_balanol/pd_Gustafsson_1999_pCREB.md) | phosphorylation of cAMP response element-binding protein (CREB) ← balanol · direct Emax (saturable) effect | — | Gustafsson AB et al., Differential and selective inhibition o…, Molecular pharmacology (1999) | [10.1124/mol.56.2.377](https://doi.org/10.1124/mol.56.2.377) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.80).">rat</span> | [Gustafsson_1999_pMARCKS](drugs/drug_balanol/pd_Gustafsson_1999_pMARCKS.md) | phosphorylation of myristoylated alanine-rich C kinase substrate (MARCKS) ← balanol · direct Emax (saturable) effect | — | Gustafsson AB et al., Differential and selective inhibition o…, Molecular pharmacology (1999) | [10.1124/mol.56.2.377](https://doi.org/10.1124/mol.56.2.377) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 03:08 | 0:33 | 0/0/0 | 2/0/0 | 0/0/0 | 1,742/110 | einfracz / qwen4.0-35b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Breitenlechner_2004 | irrelevant | 0 | 0 | This is a medicinal chemistry paper about novel azepane PKB inhibitors; balanol is only mentioned as a lead structure reference, and no pharmacokinetic parameters are reported. |
| popPK | Gustafsson_1999 | irrelevant | 0 | 0 | This is an in-vitro/cellular pharmacology study of balanol's kinase inhibitory effects, with no pharmacokinetic or disposition parameters reported. |
| popPK | Homan_2014 | irrelevant | 0 | 0 | This paper studies amlexanox as a GRK5 inhibitor; balanol is mentioned only once as a known GRK2 inhibitor comparator, with no pharmacokinetic data for either compound. |
| popPK | Koide_1995 | irrelevant | 0 | 0 | This is a medicinal chemistry paper focused on molecular design and biological activity of balanol analogs as protein kinase inhibitors; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Qin_2018 | irrelevant | 0 | 0 | This is a structural biology/crystallography study of a balanol derivative (N46) inhibiting PKG Iα; no pharmacokinetic parameters are reported. |
| popPK | Zhang_2006 | irrelevant | 0 | 0 | Balanol is used only as a PKC inhibitor/probe to validate an enzyme assay for S6K1; no pharmacokinetic parameters are reported. |
| popPK | Zhang_2025 | irrelevant | 1 | 0 | This is an in silico molecular docking/MD study of NEK7 inhibitors; balanol is only one of three hit compounds with no quantitative PK parameters reported. |
| popPK | Zhao_2007 | irrelevant | 0 | 0 | This is a molecular docking/computational structural biology paper; balanol is merely a ligand used as a test case for the FLIPDock software, with no pharmacokinetic parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbalanol%5D&amp;body=Drug%3A%20balanol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_balanol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
