<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Linuron&quot;}]"></div>

# Linuron

- **generic name:** Linuron
- **T3DB:** [T3D4518](http://www.t3db.ca/toxins/T3D4518) · **PubChem:** [CID 9502](https://pubchem.ncbi.nlm.nih.gov/compound/9502)

## About

Linuron is an herbicide for the pre- and post-emergence control of annual grass and broad-leaved weeds using selective and systemic action with contact and residual action. It is known to inhibit photosynthesis (photosystem II).

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Linuron is a weak competitive inhibitor of androgen receptor binding and it inhibits androgen-induced gene expression in vitro. This may partially contribute to the malformations of androgen-dependent tissues in male rats.
- **Health effects:** Linuron affects the male reproductive system of the offspring after maternal exposure during mid and late pregnancy.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4518">T3DB T3D4518</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 330-55-2</small></p>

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
| 2026-12-07 16:14 | 8:46 | 0/0/0 | 0/0/0 | 0/0/0 | 180,513/5,429 | einfracz / qwen3.8-27b | 5 | 2/3 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 39 matched, 39 returned
- **screened:** 4  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Anfossi_1993.pdf` | Anfossi P et al., Toxicokinetics and metabolism of linuro…, Xenobiotica; the fate of fo… (1993) | popPK | 10 | [10.3109/00498259309059426](https://doi.org/10.3109/00498259309059426) | [8259693](https://pubmed.ncbi.nlm.nih.gov/8259693) | The paper reports toxicokinetic parameters for linuron in rabbits, but the abstract only provides qualitative descriptions (e.g., "rapidly eliminated") without specific numeric values. |
| `Uno_2015.pdf` | Uno T et al., Functional characterization of CYP1A9 a…, Environmental toxicology an… (2015) | pgx | 5 | [10.1016/j.etap.2015.07.006](https://doi.org/10.1016/j.etap.2015.07.006) | [26233561](https://www.ncbi.nlm.nih.gov/pubmed/26233561) | metadata signals extractable PGX data (CYP1A9) |

<sub>queue written 2026-12-07 16:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anfossi_1993 | relevant | 10 | 0 | The paper reports toxicokinetic parameters for linuron in rabbits, but the abstract only provides qualitative descriptions (e.g., "rapidly eliminated") without specific numeric values. |
| PGx | Azab_2018 | not_relevant | 0 | 0 | The study investigates the phytoremediation of a herbicide in plants and bacteria, which is an environmental/toxicology context, not a human pharmacogenomic study involving PK/PD parameters. |
| PGx | Breugelmans_2010 | not_relevant | 0 | 0 | The paper focuses on the microbial degradation of linuron by bacteria, not on human pharmacokinetics or pharmacodynamics influenced by genetic variants. |
| popPK | Conley_2018 | irrelevant | 0 | 0 | The paper is an exposure/outcome study on a chemical mixture where linuron is one of many co-exposures, and it reports only reproductive tract malformations and tissue weights without measuring any kinetic parameters (half-life, clearance, etc.) for linuron. |
| popPK | Conley_2021 | irrelevant | 0 | 0 | The study is a toxicological outcome assessment of a chemical mixture and does not report any quantitative toxicokinetic parameters for linuron. |
| popPK | Crago_2012 | irrelevant | 0 | 0 | The study reports exposure effects on hormone levels and gene expression but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for linuron. |
| PGx | Crago_2012 | not_relevant | 0 | 0 | The paper investigates environmental endocrine disruption in fish, not a pharmacogenomic effect of a drug on human PK or PD parameters. |
| popPK | Goumenou_2004 | irrelevant | 0 | 0 | The paper reports genotoxicity and cytotoxicity outcomes from a micronucleus test but does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for linuron. |
| popPK | Gray_2001 | irrelevant | 0 | 0 | The paper is a review discussing antiandrogenic effects and developmental toxicity mechanisms in animals, but it does not report or provide any quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for linuron. |
| popPK | Hotchkiss_2004 | irrelevant | 1 | 1 | The paper reports endocrine-mediated developmental outcomes and hormone concentrations (testosterone/progesterone) in rats, but does not report toxicokinetic parameters (half-life, clearance, etc.) for linuron. |
| popPK | Hulsen_2002 | irrelevant | 0 | 0 | The paper describes an ecotoxicological bioassay using duckweed (Lemna minor) to monitor microbial biodegradation of linuron, reporting growth inhibition and fluorescence changes rather than toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the substance in an animal or human host. |
| popPK | Irace-Guigand_2003 | irrelevant | 0 | 0 | The paper reports environmental partition coefficients (K_com) for linuron on colloids in river water, not biological toxicokinetic parameters (half-life, clearance, etc.) for an organism. |
| popPK | Kaczyński_2024 | irrelevant | 0 | 0 | The paper reports pesticide residues and transfer factors in tea infusions, which is a food contamination and exposure study, not a toxicokinetic study with kinetic parameters for linuron. |
| popPK | Librando_2004 | irrelevant | 1 | 0 | The paper investigates membrane interactions and structural effects using DSC, reporting no quantitative toxicokinetic parameters like half-life, clearance, or rate constants for linuron. |
| popPK | Markell_2021 | irrelevant | 1 | 1 | The study reports AUC24 as a proxy for exposure equivalence between dosing routes but does not provide specific quantitative kinetic parameters (like half-life, clearance, or rate constants) for linuron, and the primary focus is methodological validation. |
| popPK | Martins_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | McIntyre_2000 | irrelevant | 0 | 0 | The paper reports in vitro receptor binding affinity (Kb) and developmental toxicology outcomes, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, bioaccumulation) for linuron. |
| popPK | Moon_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Owens_2007 | irrelevant | 0 | 0 | The paper is a validation study of the Hershberger bioassay that reports organ weight changes and dose-response endpoints (BMDs) for linuron, but it does not report quantitative toxicokinetic parameters such as half-life, clearance, volume of distribution, or partition coefficients. |
| popPK | Patzoldt_2003 | irrelevant | 0 | 0 | The paper reports on herbicide resistance mechanisms in plants (Amaranthus tuberculatus), specifically regarding triazines, and does not contain any toxicokinetic data for linuron in animals or humans. |
| popPK | Piliszek_2007 | irrelevant | 0 | 0 | The paper focuses on quantum-chemical characterization of polychlorinated trans-azoxybenzenes (impurities) and mentions linuron only as a source of these impurities, providing no toxicokinetic parameters. |
| popPK | Quintaneiro_2018 | irrelevant | 0 | 0 | The paper reports toxicity endpoints (LC50, mortality, malformations) but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for linuron. |
| popPK | Rider_2008 | irrelevant | 0 | 0 | The paper is a developmental toxicity study focusing on reproductive malformations and dose-addition modeling, containing no toxicokinetic parameters or time-course kinetic data for linuron. |
| popPK | Rodríguez-Cruz_2009 | irrelevant | 0 | 0 | The paper investigates sorption of linuron by wood components (environmental/physicochemical study) and does not report toxicokinetic parameters (half-life, clearance, etc.) for any biological species. |
| popPK | Sabbioni_1990 | irrelevant | 1 | 2 | The paper reports a relative binding index (bioavailability marker) for linuron in rats rather than quantitative toxicokinetic parameters like half-life, rate constants, or partition coefficients. |
| popPK | Scholze_2020 | relevant | 5 | 0 | The paper develops a PBK model for linuron in rats and uses in vivo kinetic data to estimate parameters, but the specific numeric values are cited as being from external sources (EFSA DARs) or Supplementary Material which is not included in the provided evidence. |
| popPK | Sultan_2001 | irrelevant | 0 | 0 | The paper is a review discussing the endocrine-disrupting mechanisms of linuron (antiandrogenic effects) without reporting any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| PGx | Takeuchi_2008 | not_relevant | 0 | 0 | The paper investigates AhR agonism and CYP1A induction by linuron in a general mouse model, not a pharmacogenomic effect where a specific gene variant alters a PK/PD parameter. |
| popPK | Turner_2002 | irrelevant | 0 | 0 | The paper focuses on the developmental effects of fenitrothion, with linuron mentioned only as a comparator in a qualitative discussion of antiandrogenic potency, and contains no toxicokinetic parameters for linuron. |
| PGx | Uno_2015 | not_relevant | 0 | 0 | The paper reports in vitro enzyme kinetics of CYP mutations on substrates, not pharmacogenomic effects on PK/PD parameters in an organism. |
| popPK | Vinggaard_2000 | irrelevant | 0 | 0 | Linuron is mentioned only as a negative control that did not inhibit aromatase activity, and no kinetic parameters are reported for it. |
| popPK | Wilson_2008 | irrelevant | 0 | 0 | The paper discusses the mechanisms of anti-androgenic action (molecular toxicodynamics) and does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for linuron. |
| popPK | Wittke_2001 | irrelevant | 0 | 0 | The paper is an analytical method for measuring a metabolite marker (3,4-DCA) and reports only exposure concentrations, not kinetic parameters for linuron. |
| popPK | Wolf_1999 | irrelevant | 0 | 0 | The paper is a developmental toxicology study focusing on reproductive malformations (e.g., reduced anogenital distance) and does not report quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for linuron. |
| popPK | unknown_1998 | irrelevant | 0 | 0 | The paper reports toxicity studies for 3,3',4,4'-Tetrachloroazobenzene, while linuron is only mentioned as a commercial derivative or source of contamination, not as the subject of kinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blinuron%5D&amp;body=Drug%3A%20linuron%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_linuron%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
