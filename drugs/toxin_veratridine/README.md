<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Veratridine&quot;}]"></div>

# Veratridine

- **generic name:** Veratridine
- **T3DB:** [T3D4061](http://www.t3db.ca/toxins/T3D4061) · **PubChem:** [CID 441081](https://pubchem.ncbi.nlm.nih.gov/compound/441081)

## About

Veratridine is a steroid-derived alkaloid from plants in the Liliaceae family that functions as a neurotoxin by activating sodium ion channels. It is primarily obtained from the herb Veratrum and sabadilla seeds. It binds to intramembrane receptor site 2 and increases intracellular Ca2+ concentration. …

- **Category:** Plant Toxin, Natural Toxin
- **Sources and uses:** Veratridine is a steroid-derived alkaloid from plants in the Liliaceae family that functions as a neurotoxin by activating sodium ion channels.
- **Mechanism of toxicity:** Veratridine is a steroid-derived alkaloid from plants in the Liliaceae family that functions as a neurotoxin by abolishing inactivation of sodium ion channels. It binds to intramembrane receptor site 2 and increases intracellular Ca2+ concentration. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4061">T3DB T3D4061</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 71-62-5</small></p>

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
| 2026-12-06 21:45 | 10:46 | 0/0/0 | 0/0/0 | 0/0/0 | 225,749/8,368 | ollama / glm-5.3-flash | 7 | 3/4 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 107 matched, 75 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gallacher_1992.pdf` | Gallacher S et al., A tissue culture assay for direct detec…, FEMS microbiology letters (1992) | pd | 4 | [10.1016/0378-1097(92)90549-4](https://doi.org/10.1016/0378-1097(92)90549-4) | [1320584](https://www.ncbi.nlm.nih.gov/pubmed/1320584) | metadata signals extractable PD data (sigmoid) |
| `Weigele_1982.pdf` | Weigele JB et al., Functional reconstitution of the purifi…, Proceedings of the National… (1982) | pd | 4 | [10.1073/pnas.79.11.3651](https://doi.org/10.1073/pnas.79.11.3651) | [6285356](https://www.ncbi.nlm.nih.gov/pubmed/6285356) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-06 21:44 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | CHAUDHRI_1959 | irrelevant | 2 | 4 | Pharmacodynamic renal/antidiuretic dose-response and clearance effects in rats; no kinetic parameters (half-life, rate constants, partitioning) for veratridine itself, though "small amounts of veratridine-like substance" excreted are mentioned without numeric values. |
| popPK | Chen_1990 | irrelevant | 0 | 0 | Veratridine (veratrine) is used as a reflex-provoking tool with no kinetic parameters of any kind. |
| popPK | Cuthbert_2015 | irrelevant | 1 | 0 | Veratridine is used only as a pharmacological tool to stimulate nerves in sheep trachea; no toxicokinetic parameters (half-life, clearance, rate constants, partitioning) for it are reported, and no numeric kinetics appear. |
| popPK | Divinetz_1984 | irrelevant | 1 | 3 | Veratridine is used only as a depolarizing agent to evoke PGE2 release in cats; no kinetic parameters (half-life, clearance, rate constants) for veratridine itself are reported. |
| popPK | Gobaille_2008 | irrelevant | 0 | 0 | Veratrine is used only as a pharmacological tool to induce Xa release; subject substance is xanthurenic acid, no veratridine kinetic parameters. |
| popPK | Hasan_2025 | irrelevant | 2 | 1 | Drug delivery/efficacy study of veratridine nanoparticles; no numeric toxicokinetic parameters for veratridine present (PK claims only qualitative, values not shown). |
| popPK | Hattori_1997 | irrelevant | 0 | 0 | Veratridine appears only as a co-incubated comparator with no kinetic parameters reported for it; the quantitative relationships concern local anesthetics. |
| popPK | Lane_1998 | irrelevant | 1 | 1 | Veratrine is used only to induce neurogenic pulmonary edema in dogs; no toxicokinetic parameters of veratridine itself are reported or quantified. |
| popPK | Maron_1994 | irrelevant | 0 | 0 | Veratrine is used only to induce sympathetic activation; no veratridine kinetic parameters are reported. |
| popPK | Ramdas_2020 | irrelevant | 0 | 0 | Veratridine appears only as an inducer of a pain model; PK parameters belong to the novel sulfonamide compounds, not veratridine. |
| PGx | Ramdas_2020 | not_relevant | 0 | 0 | Medicinal chemistry paper on NaV1.7 inhibitors; veratridine is only used in a pain model, with no gene variant effect on PK/PD reported. |
| popPK | Salaga_2021 | irrelevant | 0 | 0 | Veratridine appears only as an ion-transport challenge reagent (3×10−5 M) in Ussing chamber experiments with no toxicokinetic parameters for veratridine reported anywhere. |
| popPK | Verbny_2002 | irrelevant | 0 | 0 | Veratridine is used only as a pharmacological tool to elevate axonal sodium; no toxicokinetic parameters for it are reported. |
| popPK | Wee_2001 | irrelevant | 0 | 0 | Veratridine appears only as an analytical pharmacological tool (Na+ channel activator); the toxicokinetic parameters belong to RH-3421, a different substance. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bveratridine%5D&amp;body=Drug%3A%20veratridine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_veratridine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
