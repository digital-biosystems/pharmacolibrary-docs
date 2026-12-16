<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;(S)-2-Propylpiperidine&quot;}]"></div>

# (S)-2-Propylpiperidine

- **generic name:** (S)-2-Propylpiperidine
- **T3DB:** [T3D4028](http://www.t3db.ca/toxins/T3D4028) · **PubChem:** [CID 9985](https://pubchem.ncbi.nlm.nih.gov/compound/9985)

## About

(S)-2-Propylpiperidine is found in black elderberry. (S)-2-Propylpiperidine is an alkaloid of Amorphophalus rivieri (devil's tongue). (S)-2-Propylpiperidine belongs to the family of Alkaloids and Derivatives. These are naturally occurring chemical compounds that contain mostly basic nitrogen atoms. This group also includes some related compounds with neutral and even weakly acidic properties. …

- **Category:** Food Toxin, Natural Toxin, Plant Toxin
- **Sources and uses:** (S)-2-Propylpiperidine is found in black elderberry.
- **Mechanism of toxicity:** (S)-2-Propylpiperidine is a neurotoxin which disrupts the peripheral nervous system. It is toxic to humans and all classes of livestock; less than 0.2g is fatal to humans, with death caused by respiratory paralysis. …
- **Health effects:** Disruption of the peripheral nervous system; respiratory paralysis; death.
- **Lethal dose:** Less than 0.2g is fatal to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4028">T3DB T3D4028</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 458-88-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:127791">ChEBI 127791</a></small></p>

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
| 2026-12-06 09:58 | 3:26 | 0/0/0 | 0/0/0 | 0/0/0 | 93,814/3,413 | ollama / glm-5.3-flash | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Green_2024.pdf` | Green BT et al., The actions of varenicline on alkaloids…, Toxicon : official journal… (2024) | pd | 4 | [10.1016/j.toxicon.2024.108184](https://doi.org/10.1016/j.toxicon.2024.108184) | [39577702](https://www.ncbi.nlm.nih.gov/pubmed/39577702) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 09:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmad_2025 | irrelevant | 2 | 1 | Coniine (s_2-propylpiperidine) appears only as an identified phytochemical in in-silico/docking screening; no measured toxicokinetic parameters and no numeric kinetic values are present. |
| popPK | Barrera-Adame_2024 | irrelevant | 0 | 0 | Plant metabolomics/spatial-distribution study of coniine in hemlock tissue; no toxicokinetic parameters of 2-propylpiperidine in any species. |
| popPK | Brox_2014 | irrelevant | 2 | 1 | s_2_propylpiperidine (coniine) appears only as one of 34 analytes in an LC-MS/MS method paper; the only quantitative value is its calibration linear range, and the exemplar uptake time courses were for other compounds. |
| popPK | Dunkel_2026 | irrelevant | 0 | 0 | s_2_propylpiperidine (coniine) appears only as an analyte quantified in a homeopathic product formulation; no kinetic parameters (half-life, clearance, rates) are reported. |
| popPK | Green_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Green_2024 | irrelevant | 0 | 0 | no_text gate: only 151 chars of text extracted (&lt; 400) |
| popPK | Lee_2008 | irrelevant | 2 | 3 | The paper reports LD50 values and receptor potencies for coniine, not any toxicokinetic parameters (half-life, clearance, partitioning, etc.). |
| popPK | Lee_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Panter_1999 | irrelevant | 2 | 0 | A review of toxicity/teratogenicity; no numeric toxicokinetic parameters for 2-propylpiperidine (coniine) appear in the evidence, if any exist they are not provided. |
| popPK | Schep_2009 | irrelevant | 2 | 1 | This is a qualitative review of nicotinic alkaloid poisoning (coniine is discussed) but no numeric kinetic parameters for s_2_propylpiperidine are present in the evidence; it only cites prior papers' values. |
| popPK | Wahjuningrum_2026 | irrelevant | 0 | 0 | (S)-2-propylpiperidine appears only as a GC-MS-identified component of a bacterial crude extract fed to fish in an efficacy study, with no toxicokinetic parameters measured. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bs_2_propylpiperidine%5D&amp;body=Drug%3A%20s_2_propylpiperidine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_s_2_propylpiperidine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
