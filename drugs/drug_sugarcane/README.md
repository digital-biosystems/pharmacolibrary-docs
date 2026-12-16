<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sugarcane&quot;}]"></div>

# Sugarcane

- **generic name:** Sugarcane
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10906](https://go.drugbank.com/drugs/DB10906) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Sugarcane">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| CAN | metabolite | 340.5 | — | the paper | — | Lass_2024 |
| spironolactone | metabolite | 416.6 | — | the paper | — | Lass_2024 |
| TMS | metabolite | 388.6 | — | the paper | — | Lass_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Varela-González-Aller_2025_reference](drugs/drug_sugarcane/Sugarcane_VarelaGonzlezAller2025_reference.md) | — | 2-compartment (no model) | 4 | Varela-González-Aller J et al., Towards Personalized Lymphodepletion: A…, Pharmaceutics (2025) | [10.3390/pharmaceutics17121592](https://doi.org/10.3390/pharmaceutics17121592) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Lass_2024_reference](drugs/drug_sugarcane/Sugarcane_Lass2024_reference.md) | — | general linear (no model) | 1 | Lass J et al., Pharmacokinetics of oral spironolactone…, European journal of clinica… (2024) | [10.1007/s00228-023-03599-w](https://doi.org/10.1007/s00228-023-03599-w) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Koele_2025_TTP](drugs/drug_sugarcane/pd_Koele_2025_TTP.md) | decrease in bacterial load (time to positivity in liquid medium) ← BTZ-043total (BTZ-043 + M2) · direct Emax (saturable) effect | — | Koele SE et al., Population pharmacokinetics and exposur…, The Journal of antimicrobia… (2025) | [10.1093/jac/dkaf076](https://doi.org/10.1093/jac/dkaf076) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Koele_2025_cfu](drugs/drug_sugarcane/pd_Koele_2025_cfu.md) | decrease in bacterial load (cfu on solid medium) ← BTZ-043total (BTZ-043 + M2) · direct Emax (saturable) effect | — | Koele SE et al., Population pharmacokinetics and exposur…, The Journal of antimicrobia… (2025) | [10.1093/jac/dkaf076](https://doi.org/10.1093/jac/dkaf076) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM popPK screen).">other animal</span> | [de_2023_reproduction_rate_of_Pristina_longiseta](drugs/drug_sugarcane/pd_de_2023_reproduction_rate_of_Pristina_longiseta.md) | reproduction rate of Pristina longiseta ← sugarcane vinasse · inhibition effect | — | de Souza TTC et al., Pristina longiseta reproduction test: c…, Environmental science and p… (2023) | [10.1007/s11356-022-23861-5](https://doi.org/10.1007/s11356-022-23861-5) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **CYP2C9** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [de_2025](drugs/drug_sugarcane/pgx_de_2025_CYP2C9_safety.md) | de la Cruz CG et al., Pharmacogenomics of CYP2D6, CYP2C19, CY…, Pharmaceutics (2025) | [10.3390/pharmaceutics18010041](https://doi.org/10.3390/pharmaceutics18010041) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCB1** | `Q22` · CL | transport | [Djordjevic_2025](drugs/drug_sugarcane/pgx_Djordjevic_2025_ABCB1_Q22.md) | Djordjevic N et al., ABCB1 Polymorphism Is Associated with H…, Pediatric reports (2025) | [10.3390/pediatric17010010](https://doi.org/10.3390/pediatric17010010) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q22` · CL | metabolism | [Ling_2024](drugs/drug_sugarcane/pgx_Ling_2024_CYP2C19_Q22.md) | Ling J et al., Influence of C-reactive protein on the…, Frontiers in pharmacology (2024) | [10.3389/fphar.2024.1455721](https://doi.org/10.3389/fphar.2024.1455721) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCG2** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | transport | [Santos_2024](drugs/drug_sugarcane/pgx_Santos_2024_ABCG2_Q100.md) | Santos AFD et al., ABCG2 polymorphism and rivaroxaban phar…, Brazilian journal of medica… (2024) | [10.1590/1414-431X2024e13257](https://doi.org/10.1590/1414-431X2024e13257) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCB1** | `Q900` · equation variable | transport | [Sun_2017](drugs/drug_sugarcane/pgx_Sun_2017_ABCB1_Q900.md) | Sun LN et al., Impact of Gastric H+/K+-ATPase rs273374…, Frontiers in pharmacology (2017) | [10.3389/fphar.2017.00670](https://doi.org/10.3389/fphar.2017.00670) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ATP4A** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Sun_2017](drugs/drug_sugarcane/pgx_Sun_2017_ATP4A_Q100.md) | Sun LN et al., Impact of Gastric H+/K+-ATPase rs273374…, Frontiers in pharmacology (2017) | [10.3389/fphar.2017.00670](https://doi.org/10.3389/fphar.2017.00670) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Sun_2017](drugs/drug_sugarcane/pgx_Sun_2017_CYP2C19_Q100.md) | Sun LN et al., Impact of Gastric H+/K+-ATPase rs273374…, Frontiers in pharmacology (2017) | [10.3389/fphar.2017.00670](https://doi.org/10.3389/fphar.2017.00670) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span> | **CYP3A4** | `Q3` · CLint | metabolism | [Wang_2025](drugs/drug_sugarcane/pgx_Wang_2025_CYP3A4_Q3.md) | Wang SY et al., Impact of metabolic enzyme activity var…, Frontiers in pharmacology (2025) | [10.3389/fphar.2025.1643618](https://doi.org/10.3389/fphar.2025.1643618) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [de_2025](drugs/drug_sugarcane/pgx_de_2025_CYP2C19_Q100.md) | de la Cruz CG et al., Pharmacogenomics of CYP2D6, CYP2C19, CY…, Pharmaceutics (2025) | [10.3390/pharmaceutics18010041](https://doi.org/10.3390/pharmaceutics18010041) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q27` · CL/F | metabolism | [de_2025](drugs/drug_sugarcane/pgx_de_2025_CYP2D6_Q27.md) | de la Cruz CG et al., Pharmacogenomics of CYP2D6, CYP2C19, CY…, Pharmaceutics (2025) | [10.3390/pharmaceutics18010041](https://doi.org/10.3390/pharmaceutics18010041) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=sugarcane).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` transport, `ABCG2` transport | PGx paper |
| distribution | blood-brain barrier | `ABCB1` transport, `ABCG2` transport | PGx paper |
| distribution | mammary gland | `ABCG2` transport | PGx paper |
| distribution | placenta | `ABCB1` transport | PGx paper |
| distribution | testis | `ABCB1` transport, `ABCG2` transport | PGx paper |
| metabolism | brain | `CYP2D6` metabolism | PGx paper |
| metabolism | liver | `CYP2C19` metabolism, `CYP2C9` safety_allele, `CYP2D6` metabolism, `CYP3A4` metabolism | PGx paper |
| metabolism | small intestine | `CYP3A4` metabolism | PGx paper |
| excretion | kidney | `ABCB1` transport | PGx paper |
| excretion | liver | `ABCB1` transport, `ABCG2` transport | PGx paper |

<sub>Actors without a tissue in the table: ATP4A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 08:36 | 1:25:25 | 1/1/0 | 0/3/0 | 1/0/9 | 2,591,986/196,458 | einfracz / qwen3.8-27b | 91 | 27/63 | 91/0 | 0 |

## Coverage

- **PubMed hits:** 25642 matched, 444 returned
- **screened:** 77  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_100 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Alizadeh_2023.pdf` | Alizadeh EA et al., Optimization of bioanalysis of dried bl…, Journal of pharmacological… (2023) | pd | 5 | [10.1016/j.vascn.2023.107296](https://doi.org/10.1016/j.vascn.2023.107296) | [37482323](https://www.ncbi.nlm.nih.gov/pubmed/37482323) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Arshad_2021.pdf` | Arshad U et al., Optimisation and validation of a sensit…, bioRxiv : the preprint serv… (2021) | pd | 5 | [10.1101/2021.01.13.426426](https://doi.org/10.1101/2021.01.13.426426) | [33469585](https://www.ncbi.nlm.nih.gov/pubmed/33469585) | metadata signals extractable PD data (exposure-response) |
| `Bergeron_2001.pdf` | Bergeron L et al., Concentration-effect relationship of ci…, Anesthesiology (2001) | pd | 5 | [10.1097/00000542-200108000-00010](https://doi.org/10.1097/00000542-200108000-00010) | [11506100](https://www.ncbi.nlm.nih.gov/pubmed/11506100) | metadata signals extractable PD data (Concentration-effect) |
| `Bernstein_2008.pdf` | Bernstein G, Delivery of insulin to the buccal mucos…, Expert opinion on drug deli… (2008) | pd | 5 | [10.1517/17425247.5.9.1047](https://doi.org/10.1517/17425247.5.9.1047) | [18754753](https://www.ncbi.nlm.nih.gov/pubmed/18754753) | metadata signals extractable PD data (PK-PD) |
| `Bhardwaj_2018.pdf` | Bhardwaj P et al., Pharmacokinetic-pharmacodynamic integra…, Research in veterinary scie… (2018) | pd | 5 | [10.1016/j.rvsc.2018.10.010](https://doi.org/10.1016/j.rvsc.2018.10.010) | [30384141](https://www.ncbi.nlm.nih.gov/pubmed/30384141) | metadata signals extractable PD data (PK/PD) |
| `Blanchet_2018.pdf` | Blanchet B et al., A PK/PD study of Delta-4 abiraterone me…, Pharmacological research (2018) | pd | 5 | [10.1016/j.phrs.2018.08.016](https://doi.org/10.1016/j.phrs.2018.08.016) | [30142421](https://www.ncbi.nlm.nih.gov/pubmed/30142421) | metadata signals extractable PD data (PK/PD) |
| `Brunetti_2023.pdf` | Brunetti L et al., Pharmacokinetics and Pharmacodynamics o…, Molecular nutrition & food… (2023) | pd | 5 | [10.1002/mnfr.202200550](https://doi.org/10.1002/mnfr.202200550) | [36843307](https://www.ncbi.nlm.nih.gov/pubmed/36843307) | metadata signals extractable PD data (PK-PD) |
| `Castle_2016.pdf` | Castle JR et al., Comparative Pharmacokinetic/Pharmacodyn…, Journal of diabetes science… (2016) | pd | 5 | [10.1177/1932296816653141](https://doi.org/10.1177/1932296816653141) | [27325390](https://www.ncbi.nlm.nih.gov/pubmed/27325390) | metadata signals extractable PD data (PK/PD) |
| `Cook_1987.pdf` | Cook JA et al., Development of acute tolerance to bumet…, Pharmaceutical research (1987) | pd | 5 | [10.1023/a:1016426110571](https://doi.org/10.1023/a:1016426110571) | [3508546](https://www.ncbi.nlm.nih.gov/pubmed/3508546) | metadata signals extractable PD data (Emax) |
| `Creemers_1997.pdf` | Creemers GJ et al., Phase I and pharmacologic study of oral…, Journal of clinical oncolog… (1997) | pd | 5 | [10.1200/JCO.1997.15.3.1087](https://doi.org/10.1200/JCO.1997.15.3.1087) | [9060549](https://www.ncbi.nlm.nih.gov/pubmed/9060549) | metadata signals extractable PD data (sigmoid) |
| `Duvauchelle_2023.pdf` | Duvauchelle T et al., Bioavailability and cardiovascular effe…, British journal of clinical… (2023) | pd | 5 | [10.1111/bcp.15545](https://doi.org/10.1111/bcp.15545) | [36136762](https://www.ncbi.nlm.nih.gov/pubmed/36136762) | metadata signals extractable PD data (PK/PD) |
| `Esmaeili_2022.pdf` | Esmaeili T et al., Rivaroxaban population pharmacokinetic…, Journal of clinical pharmac… (2022) | pd | 5 | [10.1111/jcpt.13673](https://doi.org/10.1111/jcpt.13673) | [35504629](https://www.ncbi.nlm.nih.gov/pubmed/35504629) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Frey_1982.pdf` | Frey BM et al., Prednisolone pharmacodynamics assessed…, Transplantation (1982) | pd | 5 | [10.1097/00007890-198206000-00002](https://doi.org/10.1097/00007890-198206000-00002) | [6213074](https://www.ncbi.nlm.nih.gov/pubmed/6213074) | metadata signals extractable PD data (EC50) |
| `Gahane_2024.pdf` | Gahane AY et al., Evaluation of Pharmacokinetic and Pharm…, Pharmaceutical research (2024) | pd | 5 | [10.1007/s11095-024-03690-6](https://doi.org/10.1007/s11095-024-03690-6) | [38519814](https://www.ncbi.nlm.nih.gov/pubmed/38519814) | metadata signals extractable PD data (PK/PD) |
| `Gomez_2015.pdf` | Gomez DS et al., Imipenem in burn patients: pharmacokine…, The Journal of antibiotics (2015) | pd | 5 | [10.1038/ja.2014.121](https://doi.org/10.1038/ja.2014.121) | [25227503](https://www.ncbi.nlm.nih.gov/pubmed/25227503) | metadata signals extractable PD data (PK/PD) |
| `Hao_2007.pdf` | Hao K et al., Pharmacokinetic-pharmacodynamic modelin…, Acta pharmacologica Sinica (2007) | pd | 5 | [10.1111/j.1745-7254.2007.00556.x](https://doi.org/10.1111/j.1745-7254.2007.00556.x) | [17439731](https://www.ncbi.nlm.nih.gov/pubmed/17439731) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Kang_2021.pdf` | Kang DW et al., Pharmacokinetic-pharmacodynamic modelin…, International journal of ph… (2021) | pd | 5 | [10.1016/j.ijpharm.2021.120527](https://doi.org/10.1016/j.ijpharm.2021.120527) | [33781881](https://www.ncbi.nlm.nih.gov/pubmed/33781881) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Kondampati_2022.pdf` | Kondampati KD et al., Pharmacokinetic-Pharmacodynamic Study o…, Journal of equine veterinar… (2022) | pd | 5 | [10.1016/j.jevs.2022.104020](https://doi.org/10.1016/j.jevs.2022.104020) | [35605881](https://www.ncbi.nlm.nih.gov/pubmed/35605881) | metadata signals extractable PD data (PK-PD) |
| `Kumar_2017.pdf` | Kumar Puttrevu S et al., Pharmacokinetic-pharmacodynamic modelin…, Naunyn-Schmiedeberg's archi… (2017) | pd | 5 | [10.1007/s00210-017-1339-6](https://doi.org/10.1007/s00210-017-1339-6) | [28190245](https://www.ncbi.nlm.nih.gov/pubmed/28190245) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Ladebo_2020.pdf` | Ladebo L et al., Population pharmacokinetic-pharmacodyna…, Basic & clinical pharmacolo… (2020) | pd | 5 | [10.1111/bcpt.13330](https://doi.org/10.1111/bcpt.13330) | [31597014](https://www.ncbi.nlm.nih.gov/pubmed/31597014) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Lalanne_2022.pdf` | Lalanne S et al., Diffusion of amoxicillin into heart val…, The Journal of antimicrobia… (2022) | pd | 5 | [10.1093/jac/dkac379](https://doi.org/10.1093/jac/dkac379) | [36378501](https://www.ncbi.nlm.nih.gov/pubmed/36378501) | metadata signals extractable PD data (PK/PD) |
| `Maan_2020.pdf` | Maan MK et al., Integration of PK/PD for dose optimizat…, Microbial pathogenesis (2020) | pd | 5 | [10.1016/j.micpath.2020.104097](https://doi.org/10.1016/j.micpath.2020.104097) | [32105803](https://www.ncbi.nlm.nih.gov/pubmed/32105803) | metadata signals extractable PD data (PK/PD) |
| `Minamijima_2024.pdf` | Minamijima Y et al., Evaluation of plasma and urine pharmaco…, Journal of veterinary pharm… (2024) | pd | 5 | [10.1111/jvp.13407](https://doi.org/10.1111/jvp.13407) | [37753811](https://www.ncbi.nlm.nih.gov/pubmed/37753811) | metadata signals extractable PD data (PK/PD) |
| `Morales_2025.pdf` | Morales Castro D et al., Propofol and Fentanyl Pharmacokinetics…, Annals of the American Thor… (2025) | pd | 5 | [10.1513/AnnalsATS.202407-795OC](https://doi.org/10.1513/AnnalsATS.202407-795OC) | [39383576](https://www.ncbi.nlm.nih.gov/pubmed/39383576) | metadata signals extractable PD data (PK/PD) |
| `Overbosch_1988.pdf` | Overbosch D et al., The effect of probenecid on the renal t…, British journal of clinical… (1988) | pd | 5 | [10.1111/j.1365-2125.1988.tb03281.x](https://doi.org/10.1111/j.1365-2125.1988.tb03281.x) | [3370192](https://www.ncbi.nlm.nih.gov/pubmed/3370192) | metadata signals extractable PD data (EC50) |
| `Page-Sharp_2016.pdf` | Page-Sharp M et al., Validation and Application of a Dried B…, Antimicrobial agents and ch… (2016) | pd | 5 | [10.1128/AAC.01740-15](https://doi.org/10.1128/AAC.01740-15) | [26438505](https://www.ncbi.nlm.nih.gov/pubmed/26438505) | metadata signals extractable PD data (PK/PD) |
| `Poapolathep_2022.pdf` | Poapolathep S et al., Pharmacokinetic profiles of clarithromy…, Journal of veterinary pharm… (2022) | pd | 5 | [10.1111/jvp.13034](https://doi.org/10.1111/jvp.13034) | [34845734](https://www.ncbi.nlm.nih.gov/pubmed/34845734) | metadata signals extractable PD data (PK/PD) |
| `Raj_2022.pdf` | Raj JP et al., Population Pharmacokinetics of Hydroxyc…, Journal of clinical pharmac… (2022) | pd | 5 | [10.1002/jcph.2092](https://doi.org/10.1002/jcph.2092) | [35656997](https://www.ncbi.nlm.nih.gov/pubmed/35656997) | metadata signals extractable PD data (EC50) |
| `Rohatagi_1995.pdf` | Rohatagi S et al., Pharmacokinetic and pharmacodynamic eva…, Journal of clinical pharmac… (1995) | pd | 5 | [10.1002/j.1552-4604.1995.tb04045.x](https://doi.org/10.1002/j.1552-4604.1995.tb04045.x) | [8750370](https://www.ncbi.nlm.nih.gov/pubmed/8750370) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Rohatagi_1996.pdf` | Rohatagi S et al., Pharmacokinetic/pharmacodynamic modelin…, Journal of clinical pharmac… (1996) | pd | 5 | [10.1002/j.1552-4604.1996.tb04206.x](https://doi.org/10.1002/j.1552-4604.1996.tb04206.x) | [8728344](https://www.ncbi.nlm.nih.gov/pubmed/8728344) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Sakanaka_2004.pdf` | Sakanaka K et al., Ocular pharmacokinetic/ pharmacodynamic…, Pharmaceutical research (2004) | pd | 5 | [10.1023/b:pham.0000026426.20012.36](https://doi.org/10.1023/b:pham.0000026426.20012.36) | [15180332](https://www.ncbi.nlm.nih.gov/pubmed/15180332) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Salman_2015.pdf` | Salman S et al., Pharmacokinetics of Transfer of Azithro…, Antimicrobial agents and ch… (2015) | pd | 5 | [10.1128/AAC.02668-15](https://doi.org/10.1128/AAC.02668-15) | [26711756](https://www.ncbi.nlm.nih.gov/pubmed/26711756) | metadata signals extractable PD data (sigmoid) |
| `Schnepper_2020.pdf` | Schnepper M et al., Inverse liquid-solid chromatography to…, Biotechnology progress (2020) | pd | 5 | [10.1002/btpr.3048](https://doi.org/10.1002/btpr.3048) | [32663376](https://www.ncbi.nlm.nih.gov/pubmed/32663376) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Scott_2022.pdf` | Scott SC et al., Validation of a rapid liquid chromatogr…, Journal of pharmaceutical a… (2022) | pd | 5 | [10.1016/j.jpba.2021.114436](https://doi.org/10.1016/j.jpba.2021.114436) | [34735991](https://www.ncbi.nlm.nih.gov/pubmed/34735991) | metadata signals extractable PD data (exposure-response) |
| `Waaijers_2013.pdf` | Waaijers SL et al., Toxicity of new generation flame retard…, The Science of the total en… (2013) | pd | 5 | [10.1016/j.scitotenv.2013.06.110](https://doi.org/10.1016/j.scitotenv.2013.06.110) | [23886749](https://www.ncbi.nlm.nih.gov/pubmed/23886749) | metadata signals extractable PD data (EC50) |
| `Xu_2021.pdf` | Xu Y et al., Off-label use of letrozole in Chinese s…, British journal of clinical… (2021) | pd | 5 | [10.1111/bcp.14775](https://doi.org/10.1111/bcp.14775) | [33576060](https://www.ncbi.nlm.nih.gov/pubmed/33576060) | metadata signals extractable PD data (exposure-response) |
| `Zannikos_2001.pdf` | Zannikos PN et al., Pharmacokinetic-pharmacodynamic modelin…, Journal of clinical pharmac… (2001) | pd | 5 | [10.1177/00912700122009845](https://doi.org/10.1177/00912700122009845) | [11144995](https://www.ncbi.nlm.nih.gov/pubmed/11144995) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Zhang_2020.pdf` | Zhang J et al., Population pharmacokinetic/pharmacodyna…, European journal of pharmac… (2020) | pd | 5 | [10.1016/j.ejps.2020.105385](https://doi.org/10.1016/j.ejps.2020.105385) | [32454129](https://www.ncbi.nlm.nih.gov/pubmed/32454129) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Zhao_2021.pdf` | Zhao W et al., Prolonged infusion of linezolid is asso…, European journal of clinica… (2021) | pd | 5 | [10.1007/s00228-020-02978-x](https://doi.org/10.1007/s00228-020-02978-x) | [32812063](https://www.ncbi.nlm.nih.gov/pubmed/32812063) | metadata signals extractable PD data (PK/PD) |
| `Zhu_2023.pdf` | Zhu Y et al., Pharmacokinetic-pharmacodynamic (PK/PD)…, Journal of ethnopharmacology (2023) | pd | 5 | [10.1016/j.jep.2023.116589](https://doi.org/10.1016/j.jep.2023.116589) | [37142149](https://www.ncbi.nlm.nih.gov/pubmed/37142149) | metadata signals extractable PD data (PK/PD) |
| `Abdul_2016.pdf` | Abdul Karim A et al., Efficacy of cocoa pod extract as antiwr…, Journal of cosmetic dermato… (2016) | pd | 4 | [10.1111/jocd.12218](https://doi.org/10.1111/jocd.12218) | [27041391](https://www.ncbi.nlm.nih.gov/pubmed/27041391) | metadata signals extractable PD data (EC50) |
| `Aydin_2022.pdf` | Aydin D et al., Lessening the toxic effect of the methy…, Environmental science and p… (2022) | pd | 4 | [10.1007/s11356-022-19396-4](https://doi.org/10.1007/s11356-022-19396-4) | [35233668](https://www.ncbi.nlm.nih.gov/pubmed/35233668) | metadata signals extractable PD data (EC50) |
| `Bonanno_1992.pdf` | Bonanno G et al., Functional evidence for multiple gamma-…, The Journal of pharmacology… (1992) | pd | 4 |  | [1352547](https://www.ncbi.nlm.nih.gov/pubmed/1352547) | metadata signals extractable PD data (EC50) |
| `Cadena-Carrera_2023.pdf` | Cadena-Carrera S et al., Green-based methods to obtain bioactive…, Natural product research (2023) | pd | 4 | [10.1080/14786419.2022.2140802](https://doi.org/10.1080/14786419.2022.2140802) | [36370059](https://www.ncbi.nlm.nih.gov/pubmed/36370059) | metadata signals extractable PD data (EC50) |
| `Chaisawangwong_2013.pdf` | Chaisawangwong W et al., Quality assessment and scavenging activ…, Natural product research (2013) | pd | 4 | [10.1080/14786419.2012.706295](https://doi.org/10.1080/14786419.2012.706295) | [22788542](https://www.ncbi.nlm.nih.gov/pubmed/22788542) | metadata signals extractable PD data (EC50) |
| `Chhatwal_1992.pdf` | Chhatwal I et al., Isolation and characterization of draco…, Toxicon : official journal… (1992) | pd | 4 | [10.1016/0041-0101(92)90504-x](https://doi.org/10.1016/0041-0101(92)90504-x) | [1595081](https://www.ncbi.nlm.nih.gov/pubmed/1595081) | metadata signals extractable PD data (EC50) |
| `El-Mas_2003.pdf` | El-Mas MM et al., Chronic ethanol feeding potentiates alp…, Clinical and experimental h… (2003) | pd | 4 | [10.1081/ceh-120023546](https://doi.org/10.1081/ceh-120023546) | [12940474](https://www.ncbi.nlm.nih.gov/pubmed/12940474) | metadata signals extractable PD data (Emax) |
| `Gomes_2016.pdf` | Gomes SM et al., Flavonoids electrochemical detection in…, Talanta (2016) | pd | 4 | [10.1016/j.talanta.2016.03.083](https://doi.org/10.1016/j.talanta.2016.03.083) | [27154676](https://www.ncbi.nlm.nih.gov/pubmed/27154676) | metadata signals extractable PD data (EC50) |
| `Gu_2024.pdf` | Gu D et al., Optimization of liquid fermentation con…, Preparative biochemistry &… (2024) | pd | 4 | [10.1080/10826068.2023.2297703](https://doi.org/10.1080/10826068.2023.2297703) | [38147976](https://www.ncbi.nlm.nih.gov/pubmed/38147976) | metadata signals extractable PD data (EC50) |
| `Li_2022.pdf` | Li X et al., Cordycicadins A-D, Antifeedant Polyketi…, Organic letters (2022) | pd | 4 | [10.1021/acs.orglett.2c03432](https://doi.org/10.1021/acs.orglett.2c03432) | [36394522](https://www.ncbi.nlm.nih.gov/pubmed/36394522) | metadata signals extractable PD data (EC50) |
| `Liu_2023.pdf` | Liu Y et al., Antifungal Activity of Cadinane-Type Se…, Chemistry & biodiversity (2023) | pd | 4 | [10.1002/cbdv.202300879](https://doi.org/10.1002/cbdv.202300879) | [37691010](https://www.ncbi.nlm.nih.gov/pubmed/37691010) | metadata signals extractable PD data (EC50) |
| `Madden_1990.pdf` | Madden S et al., Metabolism of the contraceptive steroid…, Journal of steroid biochemi… (1990) | pd | 4 | [10.1016/0022-4731(90)90285-z](https://doi.org/10.1016/0022-4731(90)90285-z) | [2137889](https://www.ncbi.nlm.nih.gov/pubmed/2137889) | metadata signals extractable PD data (IC50) |
| `Mrabet_2016.pdf` | Mrabet A et al., Antioxidant phenolic extracts obtained…, Food chemistry (2016) | pd | 4 | [10.1016/j.foodchem.2015.10.026](https://doi.org/10.1016/j.foodchem.2015.10.026) | [26593573](https://www.ncbi.nlm.nih.gov/pubmed/26593573) | metadata signals extractable PD data (EC50) |
| `Raybould_1992.pdf` | Raybould TJ et al., A monoclonal antibody-based immunoassay…, Journal of clinical laborat… (1992) | pd | 4 | [10.1002/jcla.1860060202](https://doi.org/10.1002/jcla.1860060202) | [1403332](https://www.ncbi.nlm.nih.gov/pubmed/1403332) | metadata signals extractable PD data (IC50) |
| `Ren_2015.pdf` | Ren X et al., Bioactivity assay of porcine relaxin ba…, Journal of pharmaceutical a… (2015) | pd | 4 | [10.1016/j.jpba.2015.04.016](https://doi.org/10.1016/j.jpba.2015.04.016) | [25935614](https://www.ncbi.nlm.nih.gov/pubmed/25935614) | metadata signals extractable PD data (EC50) |
| `Sierosławska_2010.pdf` | Sierosławska A et al., Toxicity of cyanobacterial bloom in the…, Environmental toxicology an… (2010) | pd | 4 | [10.1002/etc.86](https://doi.org/10.1002/etc.86) | [20821478](https://www.ncbi.nlm.nih.gov/pubmed/20821478) | metadata signals extractable PD data (EC50) |
| `Tao_2015.pdf` | Tao S et al., [Screening of active compounds with myo…, Zhejiang da xue xue bao. Yi… (2015) | pd | 4 | [10.3785/j.issn.1008-9292.2015.03.005](https://doi.org/10.3785/j.issn.1008-9292.2015.03.005) | [26038132](https://www.ncbi.nlm.nih.gov/pubmed/26038132) | metadata signals extractable PD data (EC50) |
| `Trikha_1994.pdf` | Trikha M et al., Purification and characterization of fi…, Toxicon : official journal… (1994) | pd | 4 | [10.1016/0041-0101(94)90310-7](https://doi.org/10.1016/0041-0101(94)90310-7) | [7725320](https://www.ncbi.nlm.nih.gov/pubmed/7725320) | metadata signals extractable PD data (EC50) |
| `Yedidi_2013.pdf` | Yedidi RS et al., P2' benzene carboxylic acid moiety is a…, Antimicrobial agents and ch… (2013) | pd | 4 | [10.1128/AAC.00868-13](https://doi.org/10.1128/AAC.00868-13) | [23877703](https://www.ncbi.nlm.nih.gov/pubmed/23877703) | metadata signals extractable PD data (EC50) |
| `Bagli_1995.pdf` | Bagli M et al., Bioequivalence and absolute bioavailabi…, International journal of cl… (1995) | pgx | 8 |  | [8963481](https://www.ncbi.nlm.nih.gov/pubmed/8963481) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Becker_2010.pdf` | Becker C et al., Pharmacokinetic evaluation of idebenone, Expert opinion on drug meta… (2010) | pgx | 8 | [10.1517/17425255.2010.530656](https://doi.org/10.1517/17425255.2010.530656) | [20955109](https://www.ncbi.nlm.nih.gov/pubmed/20955109) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Byeon_2018.pdf` | Byeon JY et al., The influences of CYP2C9*1/*3 genotype…, Archives of pharmacal resea… (2018) | pgx | 8 | [10.1007/s12272-018-1070-y](https://doi.org/10.1007/s12272-018-1070-y) | [30178440](https://www.ncbi.nlm.nih.gov/pubmed/30178440) | metadata signals extractable PGX data (CYP2C9*1, PK/PD-context) |
| `Byeon_2019.pdf` | Byeon JY et al., Influence of CYP2D6 genetic polymorphis…, Archives of pharmacal resea… (2019) | pgx | 8 | [10.1007/s12272-018-1099-y](https://doi.org/10.1007/s12272-018-1099-y) | [30542809](https://www.ncbi.nlm.nih.gov/pubmed/30542809) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Byeon_2023.pdf` | Byeon JY et al., Effects of CYP2D6 and CYP2C19 genetic p…, Archives of pharmacal resea… (2023) | pgx | 8 | [10.1007/s12272-023-01462-1](https://doi.org/10.1007/s12272-023-01462-1) | [37728834](https://www.ncbi.nlm.nih.gov/pubmed/37728834) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Chadli_2025.pdf` | Chadli Z et al., Usefulness of thiopurines therapeutic d…, Therapie (2025) | pgx | 8 | [10.1016/j.therap.2025.03.001](https://doi.org/10.1016/j.therap.2025.03.001) | [40240270](https://www.ncbi.nlm.nih.gov/pubmed/40240270) | metadata signals extractable PGX data (TPMT, PK/PD-context) |
| `Cho_2023.pdf` | Cho CK et al., Effects of CYP2D6*10 allele on the phar…, Archives of pharmacal resea… (2023) | pgx | 8 | [10.1007/s12272-022-01422-1](https://doi.org/10.1007/s12272-022-01422-1) | [36542291](https://www.ncbi.nlm.nih.gov/pubmed/36542291) | metadata signals extractable PGX data (CYP2D6*10, PK/PD-context) |
| `Cusato_2018.pdf` | Cusato J et al., Pharmacogenetics of the anti-HCV drug s…, The Journal of antimicrobia… (2018) | pgx | 8 | [10.1093/jac/dky053](https://doi.org/10.1093/jac/dky053) | [29509884](https://www.ncbi.nlm.nih.gov/pubmed/29509884) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Dahl_1994.pdf` | Dahl ML et al., Stereoselective disposition of mianseri…, Clinical pharmacology and t… (1994) | pgx | 8 | [10.1038/clpt.1994.121](https://doi.org/10.1038/clpt.1994.121) | [8062494](https://www.ncbi.nlm.nih.gov/pubmed/8062494) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Dai_2021.pdf` | Dai R et al., Genetic and clinical determinants of mi…, European journal of clinica… (2021) | pgx | 8 | [10.1007/s00228-020-02936-7](https://doi.org/10.1007/s00228-020-02936-7) | [32803290](https://www.ncbi.nlm.nih.gov/pubmed/32803290) | metadata signals extractable PGX data (SLC28A3, PK/PD-context) |
| `Djordjevic_2016.pdf` | Djordjevic N et al., CYP1A2 genotype affects carbamazepine p…, European journal of clinica… (2016) | pgx | 8 | [10.1007/s00228-015-2006-9](https://doi.org/10.1007/s00228-015-2006-9) | [26762380](https://www.ncbi.nlm.nih.gov/pubmed/26762380) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Fang_2024.pdf` | Fang Y et al., Association Study of Esomeprazole Pharm…, Clinical pharmacology in dr… (2024) | pgx | 8 | [10.1002/cpdd.1334](https://doi.org/10.1002/cpdd.1334) | [37772804](https://www.ncbi.nlm.nih.gov/pubmed/37772804) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Hu_2024.pdf` | Hu Y et al., Functional assessment of CYP3A4 and CYP…, Chemico-biological interact… (2024) | pgx | 8 | [10.1016/j.cbi.2024.111154](https://doi.org/10.1016/j.cbi.2024.111154) | [39025286](https://www.ncbi.nlm.nih.gov/pubmed/39025286) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hu_2026.pdf` | Hu J et al., Effects of CYP3A4 variants and drug-dru…, Biochemical pharmacology (2026) | pgx | 8 | [10.1016/j.bcp.2026.117730](https://doi.org/10.1016/j.bcp.2026.117730) | [41571200](https://www.ncbi.nlm.nih.gov/pubmed/41571200) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Isbister_2016.pdf` | Isbister GK et al., Zero-order metoprolol pharmacokinetics…, Clinical toxicology (Philad… (2016) | pgx | 8 | [10.1080/15563650.2016.1209768](https://doi.org/10.1080/15563650.2016.1209768) | [27442605](https://www.ncbi.nlm.nih.gov/pubmed/27442605) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Jin_2012.pdf` | Jin SJ et al., The pharmacokinetics of letrozole: asso…, International journal of cl… (2012) | pgx | 8 | [10.5414/CP201709](https://doi.org/10.5414/CP201709) | [22735458](https://www.ncbi.nlm.nih.gov/pubmed/22735458) | metadata signals extractable PGX data (CYP2A6, PK/PD-context) |
| `Jornil_2010.pdf` | Jornil J et al., Identification of cytochrome P450 isofo…, Drug metabolism and disposi… (2010) | pgx | 8 | [10.1124/dmd.109.030551](https://doi.org/10.1124/dmd.109.030551) | [20007670](https://www.ncbi.nlm.nih.gov/pubmed/20007670) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Kong_2024.pdf` | Kong Q et al., Influence of TPMT and NUDT15 Genetic Po…, Genetic testing and molecul… (2024) | pgx | 8 | [10.1089/gtmb.2023.0605](https://doi.org/10.1089/gtmb.2023.0605) | [39084859](https://www.ncbi.nlm.nih.gov/pubmed/39084859) | metadata signals extractable PGX data (TPMT, PK/PD-context) |
| `Litalien_2005.pdf` | Litalien C et al., Pharmacokinetics of proton pump inhibit…, Clinical pharmacokinetics (2005) | pgx | 8 | [10.2165/00003088-200544050-00001](https://doi.org/10.2165/00003088-200544050-00001) | [15871633](https://www.ncbi.nlm.nih.gov/pubmed/15871633) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Ma_2018.pdf` | Ma Y et al., Population pharmacokinetics of theophyl…, International journal of cl… (2018) | pgx | 8 | [10.1007/s11096-018-0636-6](https://doi.org/10.1007/s11096-018-0636-6) | [29777329](https://www.ncbi.nlm.nih.gov/pubmed/29777329) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Moes_2012.pdf` | Moes DJ et al., Population pharmacokinetics and pharmac…, Clinical pharmacokinetics (2012) | pgx | 8 | [10.2165/11599710-000000000-00000](https://doi.org/10.2165/11599710-000000000-00000) | [22624503](https://www.ncbi.nlm.nih.gov/pubmed/22624503) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Ortega-Vázquez_2021.pdf` | Ortega-Vázquez A et al., Alcohol intake potentiates clozapine ad…, Drug development research (2021) | pgx | 8 | [10.1002/ddr.21774](https://doi.org/10.1002/ddr.21774) | [33336447](https://www.ncbi.nlm.nih.gov/pubmed/33336447) | metadata signals extractable PGX data (CYP1A2*1C, PK/PD-context) |
| `Saiz-Rodríguez_2019.pdf` | Saiz-Rodríguez M et al., Polymorphisms associated with fentanyl…, Basic & clinical pharmacolo… (2019) | pgx | 8 | [10.1111/bcpt.13141](https://doi.org/10.1111/bcpt.13141) | [30281924](https://www.ncbi.nlm.nih.gov/pubmed/30281924) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Sindrup_1993.pdf` | Sindrup SH et al., Pharmacokinetics of citalopram in relat…, Therapeutic drug monitoring (1993) | pgx | 8 | [10.1097/00007691-199302000-00002](https://doi.org/10.1097/00007691-199302000-00002) | [8451774](https://www.ncbi.nlm.nih.gov/pubmed/8451774) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Sundell_2020.pdf` | Sundell J et al., Population Pharmacokinetics and Pharmac…, Antimicrobial agents and ch… (2020) | pgx | 8 | [10.1128/AAC.01583-19](https://doi.org/10.1128/AAC.01583-19) | [31712201](https://www.ncbi.nlm.nih.gov/pubmed/31712201) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Takahashi_2026.pdf` | Takahashi N et al., Influence of pharmacokinetics-related p…, European journal of clinica… (2026) | pgx | 8 | [10.1007/s00228-025-03981-w](https://doi.org/10.1007/s00228-025-03981-w) | [41553485](https://www.ncbi.nlm.nih.gov/pubmed/41553485) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Xia_2026.pdf` | Xia H et al., Effects of CYP2C9 genetic polymorphism…, Biochemical pharmacology (2026) | pgx | 8 | [10.1016/j.bcp.2025.117558](https://doi.org/10.1016/j.bcp.2025.117558) | [41308926](https://www.ncbi.nlm.nih.gov/pubmed/41308926) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Xu_2024.pdf` | Xu X et al., Pharmacokinetics of nirmatrelvir/ritona…, European journal of clinica… (2024) | pgx | 8 | [10.1007/s00228-024-03691-9](https://doi.org/10.1007/s00228-024-03691-9) | [38691139](https://www.ncbi.nlm.nih.gov/pubmed/38691139) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Xue_2011.pdf` | Xue L et al., Population pharmacokinetics and pharmac…, Pharmacology (2011) | pgx | 8 | [10.1159/000331856](https://doi.org/10.1159/000331856) | [22075549](https://www.ncbi.nlm.nih.gov/pubmed/22075549) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Yang_2024.pdf` | Yang J et al., Influence of UGT2B7, UGT1A4 and ABCG2 P…, European journal of drug me… (2024) | pgx | 8 | [10.1007/s13318-024-00894-4](https://doi.org/10.1007/s13318-024-00894-4) | [38709450](https://www.ncbi.nlm.nih.gov/pubmed/38709450) | metadata signals extractable PGX data (UGT2B7, PK/PD-context) |
| `Zhao_2023.pdf` | Zhao T et al., Association of CYP2C19, CYP3A4 and ABCC…, Pharmacogenomics (2023) | pgx | 8 | [10.2217/pgs-2022-0159](https://doi.org/10.2217/pgs-2022-0159) | [36718992](https://www.ncbi.nlm.nih.gov/pubmed/36718992) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Zhao_2024.pdf` | Zhao T et al., Impact of UGT1A4 and UGT2B7 polymorphis…, Pharmacogenetics and genomi… (2024) | pgx | 8 | [10.1097/FPC.0000000000000543](https://doi.org/10.1097/FPC.0000000000000543) | [39171428](https://www.ncbi.nlm.nih.gov/pubmed/39171428) | metadata signals extractable PGX data (UGT1A4, PK/PD-context) |
| `Zheng_2023.pdf` | Zheng S et al., A systematic study to evaluate the safe…, Drug metabolism and pharmac… (2023) | pgx | 8 | [10.1016/j.dmpk.2022.100468](https://doi.org/10.1016/j.dmpk.2022.100468) | [38029471](https://www.ncbi.nlm.nih.gov/pubmed/38029471) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hellum_2007.pdf` | Hellum BH et al., The induction of CYP1A2, CYP2D6 and CYP…, Basic & clinical pharmacolo… (2007) | pgx | 7 | [10.1111/j.1742-7843.2007.00011.x](https://doi.org/10.1111/j.1742-7843.2007.00011.x) | [17214607](https://www.ncbi.nlm.nih.gov/pubmed/17214607) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Li_2017.pdf` | Li H et al., Pediatric Cytochrome P450 Activity Alte…, Drug metabolism and disposi… (2017) | pgx | 7 | [10.1124/dmd.117.077644](https://doi.org/10.1124/dmd.117.077644) | [28986475](https://www.ncbi.nlm.nih.gov/pubmed/28986475) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Mahatthanatrakul_2007.pdf` | Mahatthanatrakul W et al., Rifampin, a cytochrome P450 3A inducer,…, Journal of clinical pharmac… (2007) | pgx | 7 | [10.1111/j.1365-2710.2007.00811.x](https://doi.org/10.1111/j.1365-2710.2007.00811.x) | [17381666](https://www.ncbi.nlm.nih.gov/pubmed/17381666) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Shang_2018.pdf` | Shang DW et al., Effects of food and grapefruit juice on…, European journal of clinica… (2018) | pgx | 7 | [10.1007/s00228-017-2340-1](https://doi.org/10.1007/s00228-017-2340-1) | [28975417](https://www.ncbi.nlm.nih.gov/pubmed/28975417) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Zhang_2024.pdf` | Zhang X et al., Effect of High Altitude Environment on…, Current drug metabolism (2024) | pgx | 7 | [10.2174/0113892002277930240201101256](https://doi.org/10.2174/0113892002277930240201101256) | [38409697](https://www.ncbi.nlm.nih.gov/pubmed/38409697) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Marinac_1995.pdf` | Marinac JS et al., Dextromethorphan polymorphic hepatic ox…, Therapeutic drug monitoring (1995) | pgx | 5 | [10.1097/00007691-199504000-00003](https://doi.org/10.1097/00007691-199504000-00003) | [7624898](https://www.ncbi.nlm.nih.gov/pubmed/7624898) | metadata signals extractable PGX data (CYP2D6) |
| `Stocco_2015.pdf` | Stocco G et al., Thiopurine metabolites variations durin…, World journal of gastroente… (2015) | pgx | 5 | [10.3748/wjg.v21.i12.3571](https://doi.org/10.3748/wjg.v21.i12.3571) | [25834322](https://www.ncbi.nlm.nih.gov/pubmed/25834322) | metadata signals extractable PGX data (NAT2) |
| `Ye_2024.pdf` | Ye Z et al., CYP3A4 and CYP2C19 genetic polymorphism…, Biomedicine & pharmacothera… (2024) | pgx | 5 | [10.1016/j.biopha.2024.116421](https://doi.org/10.1016/j.biopha.2024.116421) | [38719708](https://www.ncbi.nlm.nih.gov/pubmed/38719708) | metadata signals extractable PGX data (CYP3A4) |

<sub>queue written 2026-12-12 08:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelgawad_2023 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of rifampicin, not sugarcane. |
| popPK | Abdul_2016 | irrelevant | 0 | 0 | no_text gate: only 70 chars of text extracted (&lt; 400) |
| PGx | Abolfathi_1993 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of mexiletine, not sugarcane. |
| popPK | Ahmad_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the antibiotic cefquinome in cattle, not sugarcane. |
| PGx | Al-Qurain_2021 | not_relevant | 0 | 0 | The paper describes a population pharmacokinetic model for fentanyl in humans, not sugarcane. |
| popPK | Alves_2017 | irrelevant | 0 | 0 | The study is a pharmacokinetic analysis of voriconazole in rats, not sugarcane (the subject drug). |
| popPK | Aly_2009 | irrelevant | 0 | 0 | The paper describes the isolation and cytotoxicity of natural products from a fungus, not the pharmacokinetics of the drug sugarcane. |
| popPK | Arun_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 6-mercaptopurine, not sugarcane. |
| popPK | Asikin_2013 | irrelevant | 0 | 0 | The study investigates the antioxidant properties of sugarcane molasses, not the pharmacokinetics of a drug named "sugarcane." |
| popPK | Aydin_2022 | irrelevant | 0 | 0 | no_text gate: only 93 chars of text extracted (&lt; 400) |
| PGx | Bagli_1995 | not_relevant | 0 | 0 | The paper studies levomepromazine, not sugarcane, and concludes there is no significant correlation between CYP2D6 phenotype and levomepromazine PK parameters. |
| popPK | Bai_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of imipenem, not sugarcane. |
| PGx | Ball_1992 | not_relevant | 0 | 0 | The study characterizes drug metabolism in microsomes without reporting specific gene variant (genotype) effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Baroudi_2026 | irrelevant | 0 | 0 | The paper is a study on pharmacokinetic models for tacrolimus, not sugarcane, which is not mentioned in the text. |
| popPK | Becerril-Gil_2023 | irrelevant | 0 | 0 | The study focuses on in vitro ovicidal activity of plant extracts against parasites, with no pharmacokinetic data for sugarcane. |
| PGx | Becker_2010 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of the drug idebenone in humans, not sugarcane, and does not report any pharmacogenomic effects. |
| popPK | Bell_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for pirtobrutinib, not sugarcane. |
| popPK | Bellapart_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nimodipine, not sugarcane. |
| popPK | Bello_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lasalocid in hens, not sugarcane. |
| PGx | Berger_2016 | not_relevant | 0 | 0 | The paper investigates in vitro cell models for drug metabolism and does not report on sugarcane pharmacokinetics or any pharmacogenomic effects. |
| popPK | Bergeron_2001 | irrelevant | 0 | 0 | no_text gate: only 109 chars of text extracted (&lt; 400) |
| popPK | Berthaud_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for cefazolin, not sugarcane. |
| popPK | Bertin_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for propofol, not sugarcane. |
| popPK | Bhardwaj_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of marbofloxacin, not sugarcane. |
| popPK | Bhavaraju_1993 | irrelevant | 0 | 0 | The paper describes the microbiology of sulphur dissolution by bacteria, not the pharmacokinetics of sugarcane. |
| popPK | Bi_2025 | irrelevant | 0 | 0 | The paper investigates bitter peptides in soy sauce using in-vitro cell assays and is unrelated to the pharmacokinetics of the drug "sugarcane". |
| popPK | Bing_2025 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of methotrexate and its metabolite, not sugarcane. |
| popPK | Bista_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fentanyl, not sugarcane. |
| popPK | Blaise_2018 | irrelevant | 0 | 0 | The study investigates ecotoxicity of rare earth elements in *Hydra attenuata* and is completely unrelated to the pharmacokinetics of sugarcane. |
| popPK | Blanchet_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of abiraterone, not sugarcane. |
| popPK | Boer-Pérez_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin in neonates, not for the drug "sugarcane." |
| popPK | Bonanno_1992 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study of GABAB receptors in rat cerebral cortex and does not report pharmacokinetic parameters for sugarcane. |
| popPK | Bouazza_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for prednisolone, not sugarcane. |
| popPK | Boudou-Rouquette_2012 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics and toxicity of sorafenib, not sugarcane. |
| popPK | Brooks_1991 | irrelevant | 0 | 0 | The paper discusses skin lipids and stratum corneum structure, containing no data on the drug sugarcane or its pharmacokinetics. |
| PGx | Burke_1994 | not_relevant | 0 | 0 | The paper reports on the metabolism of alkoxyresorufins by P450 enzymes in human and rat livers, not sugarcane. |
| PGx | Byeon_2019 | not_relevant | 0 | 0 | The study investigates tolterodine, not sugarcane. |
| PGx | Byeon_2023 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects of CYP2D6/CYP2C19 on the pharmacokinetics of the drug tolperisone, not sugarcane. |
| popPK | Béranger_2018 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for cefotaxime, not sugarcane. |
| popPK | Büsker_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of temozolomide, not sugarcane. |
| popPK | Cadena-Carrera_2023 | irrelevant | 0 | 0 | The paper describes the extraction and chemical analysis of bioactive compounds from *Ilex guayusa* leaves, not the pharmacokinetics of a drug named "sugarcane". |
| popPK | Calderin_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pyrazinamide and isoniazid, not for sugarcane. |
| popPK | Caon_2017 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of saquinavir mesylate, not sugarcane. |
| PGx | Carroll_1986 | not_relevant | 0 | 0 | The study examines behavioral differences in rat strains (Sprague-Dawley vs. Wistar) regarding etonitazene intake, not pharmacokinetic or pharmacodynamic parameters of sugarcane. |
| popPK | Castle_2016 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Cerreta_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug ceftazidime, not sugarcane. |
| PGx | Chadli_2025 | not_relevant | 0 | 0 | The paper does not report pharmacogenomic effects (gene variants) on PK/PD parameters; it focuses on TDM correlations with hematological parameters and only mentions genotyping as a future recommendation. |
| popPK | Chaisawangwong_2013 | irrelevant | 0 | 0 | no_text gate: only 73 chars of text extracted (&lt; 400) |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin and tazobactam, not sugarcane. |
| PGx | Chen_2024 | not_relevant | 0 | 1 | The question specifically asks about the drug 'sugarcane', but the paper reports pharmacokinetic data for the drug 'noscapine'. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rivaroxaban, not sugarcane. |
| popPK | Chhatwal_1992 | irrelevant | 0 | 0 | The paper describes the isolation and biochemical characterization of a fish venom toxin (dracotoxin) and does not study the pharmacokinetics of the drug sugarcane. |
| PGx | Cho_2023 | not_relevant | 0 | 0 | The paper reports pharmacokinetics of the drug tolperisone in humans, not sugarcane. |
| popPK | Chotsiri_2022 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of chloroquine and azithromycin, not sugarcane. |
| popPK | Chotsiri_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for primaquine, not sugarcane. |
| popPK | Chupradit_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of lopinavir/ritonavir, not sugarcane. |
| popPK | Cook_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and tolerance of bumetanide in dogs, not sugarcane. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for lamivudine (3TC), not sugarcane. |
| popPK | Crass_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polymyxin B, not sugarcane. |
| popPK | Creemers_1997 | irrelevant | 0 | 0 | no_text gate: only 122 chars of text extracted (&lt; 400) |
| PGx | Cusato_2018 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics for the drug sofosbuvir in humans, not sugarcane. |
| PGx | Cusato_2022 | not_relevant | 0 | 0 | The study explicitly states that no genetic polymorphism affected intracellular exposure, and the drug is a human antiviral, not sugarcane. |
| popPK | Czarny_2019 | irrelevant | 0 | 0 | The paper is an environmental/toxicology study on herbicidal ionic liquids and anaerobic digestion, not a pharmacokinetic study of sugarcane. |
| PGx | Dahl_1994 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of mianserin, not sugarcane. |
| PGx | Dai_2021 | not_relevant | 0 | 0 | The paper studies mizoribine pharmacokinetics in humans, not sugarcane. |
| popPK | Dai_2025 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetics for the drug tigecycline, not sugarcane. |
| PGx | Datta-Mannan_2026 | not_relevant | 0 | 0 | The paper reports drug-drug interactions in a general healthy population, not the effect of specific gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Daundkar_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enrofloxacin (and its metabolite ciprofloxacin) in buffalo calves, not sugarcane. |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a review of AI tools in drug development and contains no pharmacokinetic data for the drug sugarcane. |
| popPK | Deventer_2022 | irrelevant | 0 | 0 | The paper describes in vitro pharmacological activity (EC50/Emax) of the synthetic cannabinoid ADB-FUBIATA, not the pharmacokinetics of sugarcane. |
| PGx | Djordjevic_2016 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of carbamazepine, not sugarcane. |
| popPK | Djordjevic_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for carbamazepine, not sugarcane. |
| popPK | Dobson_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for caffeine, not sugarcane. |
| popPK | Dong_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of imipenem, not sugarcane. |
| popPK | Dorlo_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of miltefosine, not sugarcane. |
| popPK | Dova_2007 | irrelevant | 0 | 0 | The study focuses on marbofloxacin in goats, not sugarcane. |
| popPK | Duan_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for levetiracetam, not sugarcane. |
| popPK | Duranceau_2016 | irrelevant | 0 | 0 | The paper studies the toxicity of phosphorus-removal adsorbents using a bacterial bioluminescence test and contains no data for the drug sugarcane. |
| popPK | Duthaler_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ivermectin, not sugarcane. |
| popPK | Eksborg_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin and 4'epi-doxorubicin, not sugarcane. |
| popPK | El-Mas_2003 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| PGx | El_2019 | not_relevant | 0 | 0 | The paper concerns pharmacogenetics in pancreatic cancer, not pharmacokinetics or pharmacodynamics of sugarcane. |
| popPK | Elazab_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of tiamulin, not sugarcane. |
| popPK | Elder_2024 | irrelevant | 0 | 0 | The paper focuses on the cryopreservation of red blood cells using trehalose and does not involve the drug sugarcane or its pharmacokinetics. |
| popPK | Elias_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of orbifloxacin in cattle, not the drug sugarcane. |
| PGx | Eng_2016 | not_relevant | 0 | 0 | The paper discusses human pharmacogenomics and P450 enzyme inhibition, which is unrelated to the pharmacokinetics of sugarcane. |
| popPK | Esmaeili_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rivaroxaban, not sugarcane. |
| PGx | Eysselein_1990 | not_relevant | 0 | 0 | The paper studies endogenous cholecystokinin release in humans and does not involve sugarcane, gene variants, or pharmacogenomics. |
| PGx | Fang_2024 | not_relevant | 0 | 0 | The paper investigates human pharmacokinetics (Esomeprazole/CYP2C19), not sugarcane. |
| popPK | Feng_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for linezolid, not sugarcane. |
| popPK | Fitzsimmons_1997 | irrelevant | 0 | 0 | The paper investigates the mechanism of Ca2+ release in rat pancreatic cells using palmitoyl-CoA and is unrelated to the pharmacokinetics of sugarcane. |
| popPK | Fonseca_2022 | irrelevant | 0 | 0 | The paper describes the production of Copper-61 radiopharmaceuticals and is unrelated to the pharmacokinetics of sugarcane. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drugs bedaquiline and clarithromycin in zebrafish, not for the drug sugarcane. |
| popPK | Fourtillan_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefmenoxime, not sugarcane. |
| popPK | Fraga_2024 | irrelevant | 0 | 0 | The study evaluates the ecotoxicological effects and metal bioaccumulation of sugarcane vinasse (a by-product) in benthic macroinvertebrates, not the pharmacokinetics of a drug called sugarcane. |
| popPK | Franco_2015 | irrelevant | 0 | 0 | The paper is a toxicological study on arsenic biotransformation by cyanobacteria and does not involve the drug sugarcane or any pharmacokinetic parameters. |
| popPK | Frey_1982 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and PK of prednisolone, not the drug sugarcane. |
| popPK | Friberg_2000 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 5-fluorouracil in rats, not sugarcane. |
| PGx | Frischer_1987 | not_relevant | 0 | 0 | The paper concerns the drug primaquine, not sugarcane. |
| popPK | Gahane_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Fmoc-F, not sugarcane. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meropenem, not sugarcane. |
| popPK | Garg_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ciprofloxacin, not sugarcane. |
| PGx | Gascon_1987 | not_relevant | 0 | 0 | The study concerns caffeine metabolism and N-acetyltransferase phenotyping in humans, unrelated to sugarcane. |
| popPK | Gin_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not sugarcane. |
| popPK | Goeyvaerts_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for canagliflozin, not sugarcane. |
| popPK | Goeyvaerts_2026_2 | irrelevant | 0 | 0 | The study is a population pharmacokinetic/viral dynamic study of mosnodenvir (an antiviral drug), not sugarcane. |
| popPK | Gomes_2016 | irrelevant | 0 | 0 | no_text gate: only 96 chars of text extracted (&lt; 400) |
| popPK | Gomez_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for imipenem in burn patients, not for the drug sugarcane. |
| popPK | Goto_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of factor Xa inhibitors (apixaban, rivaroxaban, edoxaban), not the drug sugarcane. |
| popPK | Gregory_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ketorolac, not sugarcane. |
| popPK | Grogan_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexmedetomidine, not sugarcane. |
| popPK | Gu_2024 | irrelevant | 0 | 0 | The paper studies the fermentation and antioxidant activity of the fungus Coprinus comatus, not the pharmacokinetics of the drug sugarcane. |
| PGx | Guan_2018 | not_relevant | 0 | 0 | The study is about the drug diltiazem in humans, not sugarcane, and reports that covariates like bilirubin influenced PK parameters, not that gene variants (CYP3A4, etc.) did in the final model. |
| popPK | Haas_1994 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for topotecan, not sugarcane. |
| popPK | Hansford_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for buprenorphine in dogs, not for the drug sugarcane. |
| popPK | Hao_2007 | irrelevant | 0 | 0 | no_text gate: only 123 chars of text extracted (&lt; 400) |
| popPK | He_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of levofloxacin, not sugarcane. |
| PGx | Hellum_2007 | not_relevant | 0 | 0 | The paper investigates in vitro CYP induction by herbal products and does not involve the drug sugarcane or pharmacogenomic effects. |
| popPK | Hennis_1986 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of laudanosine in dogs, which is unrelated to sugarcane. |
| popPK | Hornik_2019 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for milrinone, not sugarcane. |
| PGx | Hu_2026 | not_relevant | 2 | 5 | The study reports pharmacogenomic effects on fexinidazole (a human drug), not sugarcane. |
| PGx | Huang_2019 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of telmisartan in human patients, not sugarcane. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acetylkitasamycin (an antibiotic) in piglets, not sugarcane. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The paper is an in vitro study on the liquid fermentation optimization and biological activity (antioxidant/anti-cancer) of a medicinal mushroom, not a pharmacokinetic study of a drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of colistin sulfate, not sugarcane. |
| PGx | Huerta-García_2020 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for isoniazid, not sugarcane. |
| popPK | Hunyadi_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of diclazuril in horses, not sugarcane. |
| popPK | Husheng_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of vancomycin, not sugarcane. |
| popPK | Igarashi_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vincristine, not sugarcane. |
| PGx | Isbister_2016 | not_relevant | 0 | 0 | The paper concerns human metoprolol pharmacokinetics and CYP2D6 status, not sugarcane. |
| popPK | Janssen_2015 | irrelevant | 0 | 0 | The study investigates the mechanism of ivermectin resistance in C. elegans and does not involve sugarcane or its pharmacokinetics. |
| popPK | Jensen_2023 | irrelevant | 0 | 0 | The study concerns pharmacokinetic monitoring of hormonal contraceptives (progestins and ethinylestradiol) and does not involve sugarcane as a drug or subject. |
| PGx | Jiao_1990 | not_relevant | 0 | 0 | The study investigates the genetic control of plasma lipoprotein levels and particle sizes in mice, which is unrelated to the pharmacokinetics or pharmacodynamics of sugarcane. |
| PGx | Jin_2012 | not_relevant | 0 | 0 | The paper analyzes the pharmacokinetics of the drug letrozole, not sugarcane, and reports no significant association between CYP2A6/CYP3A5 genotypes and letrozole PK. |
| popPK | Jing_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for isoniazid, not sugarcane. |
| popPK | Jirasomprasert_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of piperacillin, not sugarcane. |
| popPK | Johnson_1993 | irrelevant | 0 | 0 | The paper describes the isolation of a brain metabolite (arachidonic amide) and its effect on calcium channel binding in rats, containing no pharmacokinetic data or parameters for the subject drug sugarcane. |
| PGx | Jornil_2010 | not_relevant | 0 | 0 | The paper discusses paroxetine pharmacogenetics and metabolism, but does not mention sugarcane. |
| popPK | Jung_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of donepezil, not sugarcane. |
| popPK | Kagan_2023 | irrelevant | 0 | 0 | The paper is a review regarding DNA methyltransferase inhibitors (azacitidine and decitabine) and contains no data for the drug sugarcane. |
| popPK | Kamel_2022 | irrelevant | 0 | 0 | The paper describes population pharmacokinetic modeling of febuxostat, not sugarcane. |
| popPK | Kang_2021 | irrelevant | 0 | 0 | no_text gate: only 134 chars of text extracted (&lt; 400) |
| popPK | Kanji_2020 | irrelevant | 0 | 0 | The study describes the pharmacokinetics of vancomycin, not sugarcane. |
| popPK | Kapralos_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for anidulafungin, not for sugarcane. |
| PGx | Khalid_2026 | not_relevant | 0 | 0 | The text is a general review of genomics and AI in medicine and does not contain any specific pharmacogenomic data for sugarcane or any specific drug's PK/PD parameters. |
| popPK | Kharouba_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of levetiracetam, not sugarcane. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The study investigates the toxicity of plastic particles in nematodes and does not contain any pharmacokinetic data for sugarcane. |
| popPK | Koele_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug BTZ-043 (and its metabolites), not for sugarcane. |
| popPK | Kondampati_2022 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of ampicillin and cloxacillin in horses, not sugarcane. |
| popPK | Kumar_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of azilsartan medoxomil and chlorthalidone in rats, not sugarcane. |
| popPK | Kumondai_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of lenvatinib (LEN) in cancer patients, not sugarcane. |
| popPK | Ladebo_2020 | irrelevant | 0 | 0 | no_text gate: only 133 chars of text extracted (&lt; 400) |
| popPK | Lafaurie_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for the drug imipenem, not sugarcane. |
| popPK | Lan_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of meropenem, not sugarcane. |
| popPK | Lass_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for spironolactone, not for the plant sugarcane. |
| popPK | Le_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of ampicillin in neonates, not sugarcane. |
| popPK | Lee_2016 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of ramosetron, not sugarcane. |
| PGx | Lee_2024 | not_relevant | 0 | 0 | The paper discusses the metabolism of the compound aschantin, not sugarcane, and focuses on species differences rather than human pharmacogenomic variants affecting PK/PD. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for levofloxacin, not sugarcane. |
| popPK | Lei_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for marbofloxacin in pigs, not for sugarcane. |
| PGx | Lennard_1994 | not_relevant | 0 | 0 | The paper describes an assay for measuring human TPMT activity and its genetic variation, but it does not report pharmacokinetic or pharmacodynamic effects in sugarcane. |
| PGx | Li_2017 | not_relevant | 0 | 0 | The paper discusses CYP activity in NASH patients and contains no information regarding sugarcane or its pharmacokinetics/pharmacodynamics. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the antibiotic Ceftiofur Sodium (and its metabolite Desfuroylceftiofur) in pigs, not for the drug "sugarcane". |
| popPK | Li_2021 | irrelevant | 0 | 0 | The study focuses on the antiviral activity of ethacridine against SARS-CoV-2 and does not report pharmacokinetic parameters for sugarcane. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper reports on novel polyketides from a fungus and their antifeedant activity, containing no pharmacokinetic data for sugarcane. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rocuronium bromide, not sugarcane. |
| popPK | Liang_2023 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of Polymyxin B, not sugarcane. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of remimazolam, not sugarcane. |
| PGx | Lindén_1989 | not_relevant | 0 | 0 | The paper describes a method for measuring cholecystokinin in rats and does not involve sugarcane or pharmacogenomics. |
| popPK | Linnehan_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefpodoxime in dolphins, not sugarcane. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper investigates pharmacokinetic changes in a disease model (MAFLD) and does not report a pharmacogenomic effect (gene variant/genotype). |
| popPK | Lou_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of eravacycline, not sugarcane. |
| PGx | Louie_1986 | not_relevant | 0 | 0 | The paper studies adriamycin in human ovarian cancer cell lines, not sugarcane, and does not report a pharmacogenomic effect on sugarcane PK/PD. |
| PGx | Ma_2018 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of theophylline, not sugarcane. |
| popPK | Maan_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug aditoprim in bovines, not sugarcane. |
| popPK | Mace_2022 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on vascular reactivity in mice and does not report pharmacokinetic parameters for sugarcane. |
| PGx | Mahatthanatrakul_2007 | not_relevant | 0 | 0 | The paper studies drug-drug interaction (rifampin/risperidone), not pharmacogenomics, and does not involve sugarcane. |
| popPK | Manchandani_2018 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for polymyxin B, not sugarcane. |
| popPK | Mancini_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of cytarabine in dogs, not sugarcane. |
| popPK | Mangin_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for prednisolone (metabolite of prednisone), not for the subject drug sugarcane. |
| popPK | Maranchick_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetics for pyrazinamide and ethambutol, not sugarcane. |
| PGx | Marinac_1995 | not_relevant | 0 | 0 | The paper reports the phenotype of dextromethorphan, not sugarcane. |
| popPK | Marín_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of orbifloxacin in rabbits, not the drug "sugarcane". |
| popPK | McNamara_1990 | irrelevant | 0 | 0 | The paper is an in-vitro neurotoxicity study of NMDA and glycine, not a pharmacokinetic study of sugarcane. |
| popPK | Meenks_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftriaxone, not sugarcane. |
| PGx | Meng_2024 | not_relevant | 0 | 0 | The study focuses on the metabolic profile of paclitaxel in rats and does not involve sugarcane or human pharmacogenomics. |
| PGx | Milovanovic_2016 | not_relevant | 0 | 0 | The paper reports the pharmacogenomic effect of CYP2C8 on carbamazepine (a human drug), not on sugarcane. |
| popPK | Mingrone_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dodecanedioic acid, not sugarcane. |
| PGx | Moes_2012 | not_relevant | 0 | 0 | The study focuses on human renal transplant patients and the drug everolimus, not sugarcane. |
| PGx | Monfort_1993 | not_relevant | 0 | 0 | The paper concerns animal reproduction (Eld's deer) and does not report any pharmacogenomic effects on PK/PD parameters. |
| PGx | Mori_1995 | not_relevant | 0 | 0 | The paper studies the effect of cigarette smoke on the mutagenic activation of carcinogens in hamsters, unrelated to the pharmacogenomics of sugarcane. |
| popPK | Mrabet_2016 | irrelevant | 0 | 0 | The paper describes the extraction and antioxidant properties of phenolic compounds from dates (Phoenix dactylifera), which is a food chemistry/botanical study, not a pharmacokinetic study of the drug sugarcane. |
| popPK | Müller_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for mycophenolic acid (MPA), not sugarcane. |
| popPK | Nagai_1998 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cisplatin, not sugarcane. |
| popPK | Nelson_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of buprenorphine in horses, not sugarcane. |
| popPK | Ni_2024 | irrelevant | 0 | 0 | The paper studies the herbicidal activity of essential oils on weeds and contains no pharmacokinetic data for sugarcane. |
| popPK | Nikolic_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tamsulosin, not sugarcane. |
| PGx | Nilles_2024 | not_relevant | 0 | 0 | The paper analyzes drug-drug interactions and enzyme induction mechanisms in primary hepatocytes, not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of sugarcane. |
| PGx | Oh_2017 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of oseltamivir in humans, not sugarcane. |
| popPK | Okai_2006 | irrelevant | 0 | 0 | The paper is an in-vitro study on the radical-scavenging activity of rice bran extracts and contains no pharmacokinetic data for sugarcane. |
| popPK | Oliveira_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of naproxen, not sugarcane. |
| PGx | Ortega-Vázquez_2021 | not_relevant | 2 | 3 | The paper reports a pharmacogenomic effect on an adverse reaction (PD), but there is no mention or data for sugarcane as the subject. |
| popPK | Overbosch_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of benzylpenicillin and probenecid, not sugarcane. |
| popPK | Padari_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of meropenem in neonates, not sugarcane. |
| popPK | Paniagua-García_2023 | irrelevant | 0 | 0 | The paper describes the extraction of compounds from hops, not the pharmacokinetics of the drug sugarcane. |
| popPK | Parke_1998 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cyclosporine, not sugarcane. |
| PGx | Patel_2019 | not_relevant | 0 | 0 | The study investigates pharmacokinetic drug-herb interactions in rats, not the effect of a gene variant on a PK parameter. |
| PGx | Perez-Paramo_2023 | not_relevant | 0 | 0 | The paper reports pharmacogenomics for cotinine/nicotine metabolism, not sugarcane. |
| popPK | Peña-Lorenzo_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for isavuconazole, not sugarcane. |
| popPK | Pressiat_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxyurea, not sugarcane. |
| popPK | Pusterla_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for diclazuril, not sugarcane. |
| popPK | Qi_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the antibiotic latamoxef, not for the drug "sugarcane". |
| popPK | Qin_2023 | irrelevant | 0 | 0 | The paper studies the inhibitory effects of copper nanomaterials on the fungus Aspergillus niger and contains no pharmacokinetic data for the drug sugarcane. |
| PGx | Raghavan_1985 | not_relevant | 0 | 0 | The paper concerns the diagnosis of GM2-gangliosidosis in human fibroblasts and has nothing to do with sugarcane or pharmacokinetics. |
| popPK | Raj_2022 | irrelevant | 0 | 0 | no_text gate: only 155 chars of text extracted (&lt; 400) |
| popPK | Rao_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for imipenem, not sugarcane. |
| PGx | Rasmussen_1994 | not_relevant | 0 | 0 | The paper describes a method for measuring theophylline metabolites in human liver microsomes and does not mention sugarcane. |
| popPK | Raulic_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of robenacoxib in rainbow trout, not the drug sugarcane. |
| popPK | Ren_2015 | irrelevant | 0 | 0 | no_text gate: only 101 chars of text extracted (&lt; 400) |
| PGx | Rhodes_2011 | not_relevant | 0 | 0 | The paper focuses on method development for assessing CYP induction in hepatocytes and does not report pharmacogenomic effects on sugarcane. |
| popPK | Roberts_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for remdesivir, not sugarcane. |
| popPK | Rohatagi_1995 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Rohatagi_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fluocortolone, not sugarcane. |
| PGx | Rusakov_1991 | not_relevant | 0 | 0 | The paper is unrelated to sugarcane or sugarcane drug pharmacogenomics. |
| PGx | Ryu_2024 | not_relevant | 0 | 0 | The paper investigates the effect of a chemical compound (Perillyl Alcohol) on CYP450 enzymes, not a genetic variant or pharmacogenomic effect on a specific drug's PK/PD. |
| popPK | Saad_1987 | irrelevant | 0 | 0 | The study describes receptor binding of leukotriene B4 in guinea pig lung membranes and does not involve sugarcane or pharmacokinetic parameters. |
| popPK | Sadan_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug nicardipine, not for sugarcane. |
| popPK | Sadan_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug nicardipine, not sugarcane. |
| popPK | Sahin_2022 | irrelevant | 0 | 0 | The study focuses on cashew nut shell liquid derivatives (LDT409), not the drug sugarcane, and reports pharmacokinetics in mice for a different compound. |
| PGx | Saiz-Rodríguez_2019 | not_relevant | 0 | 0 | The paper studies fentanyl pharmacogenomics, not sugarcane. |
| popPK | Sakanaka_2004 | irrelevant | 0 | 0 | no_text gate: only 94 chars of text extracted (&lt; 400) |
| PGx | Salem_2014 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for the drug efavirenz, not sugarcane. |
| popPK | Salman_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of azithromycin, not sugarcane, and does not report parameters for the target substance. |
| popPK | Sang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enrofloxacin and ciprofloxacin, not sugarcane. |
| PGx | Santarpia_2016 | not_relevant | 0 | 0 | The paper is a review of pharmacogenetics in non-small cell lung cancer treatment and does not report any pharmacokinetic or pharmacodynamic effects related to sugarcane. |
| popPK | Schedenffeldt_2024 | irrelevant | 0 | 0 | The study assesses the toxicity of herbicides to earthworms and does not report any pharmacokinetic parameters for sugarcane. |
| popPK | Schmidt_2015 | irrelevant | 0 | 0 | The paper is a toxicology study focusing on baseline toxicity and chemical activity in algae, not a pharmacokinetic study of sugarcane. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ocrelizumab (a monoclonal antibody for multiple sclerosis), not for sugarcane. |
| popPK | Sevastos_2016 | irrelevant | 0 | 0 | The paper describes fungal resistance to fungicides and contains no pharmacokinetic data for sugarcane. |
| PGx | Shang_2018 | not_relevant | 0 | 0 | The study investigates food and grapefruit juice effects on blonanserin PK, not sugarcane, and does not involve genetic variants. |
| popPK | Shore_1985 | irrelevant | 0 | 0 | The paper is an in-vitro physiological study on prostaglandins in canine tracheal smooth muscle and does not report pharmacokinetic parameters for sugarcane. |
| popPK | Shore_1987 | irrelevant | 0 | 0 | The paper studies guinea pig lung contractions induced by FMLP and is not a pharmacokinetic study of sugarcane. |
| popPK | Siao_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amantadine, not sugarcane. |
| popPK | Sierosławska_2010 | irrelevant | 0 | 0 | The paper is an environmental toxicology study of cyanobacterial blooms, not a pharmacokinetic study of sugarcane. |
| popPK | Skinner_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rifabutin, not sugarcane. |
| popPK | Smeets_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for midazolam, not sugarcane. |
| PGx | Smeets_2022 | not_relevant | 0 | 0 | The paper investigates the impact of inflammation (IL-6) on midazolam clearance, not a gene variant/genotype (pharmacogenomic effect). |
| popPK | Smekal_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of beta-lactam antibiotics (cefotaxime, piperacillin-tazobactam, meropenem) in human ICU patients, not sugarcane. |
| popPK | Somogyi_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for florfenicol, not sugarcane. |
| popPK | Sridharan_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for acetaminophen, not sugarcane. |
| popPK | Stein_2015 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of ceftaroline, not sugarcane. |
| PGx | Stocco_2015 | not_relevant | 0 | 0 | The paper concerns human pharmacogenomics (thiopurines and N-acetyl transferase), not sugarcane. |
| popPK | Sugiarto_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lumefantrine and artemether, not for the drug "sugarcane". |
| PGx | Sundell_2020 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of the human drug Ethambutol, not the plant sugarcane. |
| popPK | Sunnåker_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mitiperstat, not sugarcane. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of 5-fluorouracil, not sugarcane. |
| PGx | Szkutnik-Fiedler_2024 | not_relevant | 0 | 0 | The study reports a drug-drug interaction between olaparib and regorafenib in rats, not a pharmacogenomic effect (gene variant influence) on a drug parameter. |
| popPK | Tan_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for 5-fluorouracil, not sugarcane. |
| popPK | Tang_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of amoxicillin, not sugarcane. |
| PGx | Tang_2020 | not_relevant | 0 | 0 | The paper studies the effect of gene variants on the metabolism of sildenafil, not sugarcane. |
| popPK | Tao_2015 | irrelevant | 0 | 0 | no_text gate: only 92 chars of text extracted (&lt; 400) |
| popPK | Tarral_1988 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of teicoplanin, not sugarcane. |
| popPK | Taubert_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of finafloxacin, not sugarcane. |
| popPK | Teixeira-Silva_2020 | irrelevant | 0 | 0 | The paper is a study of fungal effectors in sugarcane plants and contains no pharmacokinetic data for any drug. |
| popPK | Teixeira_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meloxicam in dogs, not sugarcane. |
| PGx | Thomas_2026 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on isoniazid, not sugarcane. |
| popPK | Tian_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of shuanghuanglian (forsythiaside) and azithromycin, not sugarcane. |
| PGx | Tlaye_2025 | not_relevant | 2 | 5 | The paper studies aspirin, not sugarcane. |
| popPK | Tohda_2021 | irrelevant | 0 | 0 | The paper describes an in-vitro electrophysiological study of serotonin receptors in Xenopus oocytes and does not involve the drug sugarcane or any pharmacokinetic parameters. |
| popPK | Trikha_1994 | irrelevant | 0 | 0 | no_text gate: only 143 chars of text extracted (&lt; 400) |
| popPK | Tsai_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of asarone in rabbits, not sugarcane. |
| popPK | Varela-González-Aller_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for fludarabine, not sugarcane. |
| popPK | Verougstraete_2021 | irrelevant | 0 | 0 | The study concerns the characterization of a new opioid (brorphine) and is unrelated to the drug sugarcane. |
| popPK | Vorontsova_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for misoprostol (specifically its metabolite MPA), not sugarcane. |
| popPK | Waaijers_2013 | irrelevant | 0 | 0 | The study investigates the toxicity of flame retardants in Daphnia magna and does not involve the drug sugarcane or its pharmacokinetics. |
| popPK | Wada_2023 | irrelevant | 0 | 0 | The paper reports population PK parameters for sparsentan, not sugarcane. |
| PGx | Wada_2023 | not_relevant | 0 | 0 | The study analyzes demographic, physiological (renal/hepatic), and drug-drug interaction covariates, but does not report genetic polymorphisms or pharmacogenomic effects. |
| popPK | Wang_2003 | irrelevant | 0 | 0 | The paper describes a method for measuring methionine adenosyltransferase activity using esculetin and scopoletin, and does not involve the pharmacokinetics of sugarcane. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ethanamizuril, not the target drug sugarcane. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of harmaline metabolism by heme peroxidases, not a pharmacokinetic study of sugarcane, and does not report PK parameters for the target drug. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the antibiotic meropenem, not for sugarcane. |
| popPK | Wang_2024_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fluconazole, not sugarcane. |
| popPK | Wang_2024_3 | irrelevant | 0 | 0 | The study is about Saxagliptin, not sugarcane. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for polymyxin B, not for sugarcane. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for voriconazole, not sugarcane. |
| PGx | Wei_2022 | not_relevant | 0 | 0 | The paper reports on sugarcane, not mycophenolate mofetil, and contains no information about sugarcane pharmacokinetics or pharmacodynamics. |
| popPK | Williams_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cabozantinib, not sugarcane. |
| PGx | Wu_2017 | not_relevant | 0 | 0 | The paper studies the metabolism and cytotoxicity of the biocide triclosan, not the pharmacogenomics of sugarcane (a crop) or a pharmaceutical drug. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin in infants, not sugarcane. |
| PGx | Xia_2026 | not_relevant | 2 | 5 | The study investigates trimethoprim metabolism and CYP2C9 polymorphisms in humans and rats, not sugarcane. |
| popPK | Xiao_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the antibiotic tiamulin in chickens, not for the drug 'sugarcane'. |
| popPK | Xiao_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of olanzapine, not the subject drug sugarcane. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper describes population pharmacokinetic models for daptomycin, not sugarcane. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| popPK | Xu_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin, not sugarcane. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enrofloxacin in largemouth bass, not the drug sugarcane. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study is a systematic review and external validation of population pharmacokinetic models for vancomycin, not sugarcane. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polymyxin B, not sugarcane. |
| PGx | Xue_2025 | not_relevant | 0 | 0 | The study investigates the pharmacogenomic effect on a drug in humans (breast cancer patients), not on a pharmacokinetic or pharmacodynamic parameter of sugarcane. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dasatinib, not sugarcane. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of apatinib, not sugarcane. |
| PGx | Yang_2023 | not_relevant | 0 | 0 | The paper investigates apatinib pharmacokinetics, not sugarcane. |
| popPK | Yang_2023_2 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of linezolid, not sugarcane. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for iruplinalkib (an ALK/ROS1 inhibitor), not sugarcane. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug linezolid, not sugarcane. |
| PGx | Ye_2022 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of fluvoxamine, not sugarcane. |
| PGx | Ye_2024 | not_relevant | 0 | 0 | The paper studies tofacitinib metabolism and the question asks about sugarcane. |
| popPK | Yedidi_2013 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | Ying_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Qzhou Fructus Aurantii components (neohesperidin, luteolin, nobiletin) in rats, not the drug sugarcane. |
| popPK | Yu_2004 | irrelevant | 0 | 0 | The paper is a review of bioanalytical methods for antisense oligonucleotides and does not concern the drug sugarcane or report any pharmacokinetic parameters for it. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of mycophenolic acid (MPA), not the drug sugarcane. |
| popPK | Zang_2022 | irrelevant | 0 | 0 | The paper is about valproic acid pharmacokinetics, not sugarcane. |
| popPK | Zannikos_2001 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Zhang_2011 | irrelevant | 0 | 0 | The paper is about flavonoids from Lupinus texensis and their in vitro radical scavenging activity, not the pharmacokinetics of sugarcane. |
| PGx | Zhang_2024 | not_relevant | 0 | 0 | The paper examines the effect of high altitude environment (not a gene variant/genotype/phenotype) on PK/PD of warfarin, and does not study sugarcane. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for imipenem, not sugarcane. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sivelestat, not sugarcane. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for the drug imatinib, not sugarcane. |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tulathromycin, not sugarcane. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefepime, not for sugarcane. |
| popPK | Zhao_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linezolid, not sugarcane. |
| PGx | Zhao_2023 | not_relevant | 0 | 0 | The paper concerns the drug voriconazole, not sugarcane. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper studies plant virology (Cucumber Mosaic Virus in *Nicotiana benthamiana*) and does not involve sugarcane or pharmacokinetics. |
| popPK | Zheng_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of azithromycin, not sugarcane. |
| PGx | Zheng_2023 | not_relevant | 0 | 0 | The paper focuses on ticagrelor and aspirin in human patients, not sugarcane. |
| popPK | Zhi_2018 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for cefathiamidine, not for sugarcane. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tigecycline, not for sugarcane. |
| popPK | Zhu_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of streptomycin, not sugarcane. |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Perilla Folium (a plant extract) in rats, not the drug "sugarcane". |
| popPK | dUscio_1995 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of cyclosporine, not the pharmacokinetics of sugarcane. |
| popPK | da_2016 | irrelevant | 0 | 0 | The paper studies the antidiarrheal activity of a plant extract (Croton grewioides), not the pharmacokinetics of the drug sugarcane. |
| popPK | de_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefepime, not for sugarcane. |
| PGx | van_1989 | not_relevant | 0 | 0 | The paper studies bacterial metabolism in chemostats and is unrelated to pharmacogenomics or pharmacokinetics/pharmacodynamics. |
| popPK | van_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amlodipine, not sugarcane. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsugarcane%5D&amp;body=Drug%3A%20sugarcane%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sugarcane%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 07:52 UTC</sub>
