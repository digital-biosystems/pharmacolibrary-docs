<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Cyprodinil&quot;}]"></div>

# Cyprodinil

- **generic name:** Cyprodinil
- **T3DB:** [T3D3820](http://www.t3db.ca/toxins/T3D3820) · **PubChem:** [CID 86367](https://pubchem.ncbi.nlm.nih.gov/compound/86367)

## About

Cyprodinil is a fungicide that acts by inhibition of germ tube elongation and hyphal mycelia. Cyprodinil is applied to the foliage of almonds, grapes, stone fruit crops, and pome fruit crops to control plant diseases.

- **Category:** Pesticide, Food Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3820">T3DB T3D3820</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 121552-61-2</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cyprodinil | parent | 225.295 | C14H15N3 | PubChem | [86367](https://pubchem.ncbi.nlm.nih.gov/compound/86367) | Scholze_2020 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Scholze_2020_reference](drugs/toxin_cyprodinil/Cyprodinil_Scholze2020_reference.md) | — | 1-compartment (no model) | 8 | Scholze M et al., Quantitative in Vitro to in Vivo Extrap…, Environmental health perspe… (2020) | [10.1289/EHP6774](https://doi.org/10.1289/EHP6774) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 09:19 | 9:45 | 0/1/0 | 0/0/0 | 0/0/0 | 242,845/18,548 | einfracz / qwen3.8-27b | 13 | 2/8 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 32 matched, 32 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Fan_2023 | not_relevant | 0 | 0 | The paper discusses a genetic mutation (Bcmdl1) in a plant pathogen (Botrytis cinerea) conferring resistance to a fungicide, which is not a pharmacogenomic effect on human PK/PD parameters. |
| popPK | Imholt_2023 | irrelevant | 2 | 0 | The study measures tissue residue concentrations (exposure dosimetry) in voles but does not report derived toxicokinetic parameters (e.g., clearance, half-life, rate constants) for cyprodinil. |
| popPK | John_2026 | irrelevant | 0 | 0 | The paper describes an educational music tool for antimicrobial stewardship and contains no data for cyprodinil or any toxicokinetic parameters. |
| popPK | Lafon_2020 | irrelevant | 0 | 0 | The paper is a neurotoxicology study investigating the mechanism of Aβ aggregation in Alzheimer's mice, containing no toxicokinetic parameters (half-life, clearance, etc.) for cyprodinil. |
| popPK | Lauper_2022 | irrelevant | 5 | 0 | The paper uses laboratory-derived rate constants for cyprodinil to model field bioaccumulation in gammarids, but the specific numeric values for these parameters are cited from other studies (Munz et al.) and are not present in the provided evidence. |
| popPK | Medjakovic_2014 | irrelevant | 0 | 0 | The paper reports in vitro receptor binding affinities (EC50) and not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Neely_2012 | irrelevant | 0 | 0 | The paper describes a software tool (Pmetrics) and uses simulated data for a generic intravenous drug to demonstrate statistical methods; it does not report kinetic parameters for cyprodinil. |
| popPK | Orton_2011 | irrelevant | 0 | 0 | The paper reports in vitro receptor binding and antiandrogenic potency (IC20/EC20) for cyprodinil, but contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Quaschning_2001 | irrelevant | 0 | 0 | The paper focuses on uremic dyslipidemia in end-stage renal disease patients and contains no data or parameters related to cyprodinil. |
| popPK | Raths_2023 | relevant | 9 | 0 | The paper reports toxicokinetic modeling and bioaccumulation parameters for cyprodinil in gammarids, but the specific numeric values are not present in the provided text. |
| popPK | Raths_2023_2 | relevant | 9 | 0 | The paper explicitly reports toxicokinetic parameters (uptake/elimination rates) for cyprodinil in amphipods, but the specific numeric values are located in the main text tables or supplementary material which are not included in the provided evidence. |
| popPK | Tankiewicz_2023 | irrelevant | 2 | 9 | The study measures the rate of pesticide permeation through apple peel into pulp (physicochemical transfer), not biological toxicokinetic parameters such as elimination or metabolism rates in an organism. |
| popPK | Toro_2003 | irrelevant | 0 | 0 | The paper studies bioenergetics and pollutant accumulation (OChs, PAHs) in mussels and does not mention cyprodinil or provide any kinetic parameters for it. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports environmental dissipation half-lives in strawberry plants, not biological toxicokinetic parameters in humans or animals. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyprodinil%5D&amp;body=Drug%3A%20cyprodinil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyprodinil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 09:17 UTC</sub>
