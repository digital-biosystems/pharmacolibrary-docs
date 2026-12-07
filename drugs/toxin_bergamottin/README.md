<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Bergamottin&quot;}]"></div>

# Bergamottin

- **generic name:** Bergamottin
- **T3DB:** [T3D0834](http://www.t3db.ca/toxins/T3D0834) · **PubChem:** [CID 7251175](https://pubchem.ncbi.nlm.nih.gov/compound/7251175)

## About

Bergamottin is found in citrus. Bergamottin is a constituent of bergamot oil. Also from lemon oil and oils of other Citrus species and carrot (Daucus carota) Bergamottin is a natural furanocoumarin found principally in grapefruit juice. …

- **Category:** Plant Toxin, Food Toxin, Natural Toxin
- **Mechanism of toxicity:** Bergamottin is a potent chemopreventive agent against aflatoxin B1-inducible cyotoxicity in H4IIE cells with a bifunctional effects on glutathione S-transferase and CYP1A. Potent inhibitor and inactivator of cytochrome P450 1A1-mediated monooxygenase in both murine hepatic microsomes and in a reconstituted system using purified human P450 1A1. …
- **Health effects:** The furocoumarin 8-methoxypsoralen is carcinogenic to humans, and possibly 5-methoxypsoralen as well. There is some evidence from mouse studies that other furocoumarins are carcinogenic when combined with exposure to UVA radiation. …
- **Carcinogenicity:** Not listed by IARC. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0834">T3DB T3D0834</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 7380-40-7</small></p>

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
| 2026-12-06 16:38 | 16:56 | 0/0/0 | 0/0/0 | 0/0/0 | 131,229/34,942 | openai / gpt-6-luna | 12 | 8/4 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 117 matched, 89 returned
- **screened:** 10  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_15 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pilla_2021.pdf` | Pilla Reddy V et al., Food constituent- and herb-drug interac…, British journal of clinical… (2021) | popPK | 10 | [10.1111/bcp.14822](https://doi.org/10.1111/bcp.14822) | [33733472](https://pubmed.ncbi.nlm.nih.gov/33733472) | A bergamottin PBPK model is reported, but no numeric bergamottin kinetic parameters are shown in the evidence. |
| `Suzuki_2020.pdf` | Suzuki K et al., Bergamottin can be used to assess CYP3A…, Xenobiotica; the fate of fo… (2020) | popPK | 10 | [10.1080/00498254.2019.1644389](https://doi.org/10.1080/00498254.2019.1644389) | [31317804](https://pubmed.ncbi.nlm.nih.gov/31317804) | The rat study reports bergamottin’s numeric CYP3A inactivation rate constant (kobs). |
| `Yuan_2026.pdf` | Yuan Q et al., Mechanistic Analyses and Physiologicall…, Clinical pharmacology and t… (2026) | popPK | 9 | [10.1002/cpt.70583](https://doi.org/10.1002/cpt.70583) | [43126813](https://pubmed.ncbi.nlm.nih.gov/43126813) | Bergamottin is included in PBPK models, but no numeric parameter values are present in the provided evidence. |
| `Lim_2005.pdf` | Lim HK et al., Automated screening with confirmation o…, Drug metabolism and disposi… (2005) | popPK | 8 | [10.1124/dmd.104.003475](https://doi.org/10.1124/dmd.104.003475) | [15860655](https://pubmed.ncbi.nlm.nih.gov/15860655) | Bergamottin is reported as a mechanism-based inactivator, but its numeric kinetic values are not included in the evidence. |
| `Mertens-Talcott_2007.pdf` | Mertens-Talcott SU et al., Polymethoxylated flavones and other phe…, Journal of agricultural and… (2007) | pd | 4 | [10.1021/jf063138v](https://doi.org/10.1021/jf063138v) | [17348674](https://www.ncbi.nlm.nih.gov/pubmed/17348674) | metadata signals extractable PD data (sigmoid) |
| `Bailey_2000.pdf` | Bailey DG et al., Grapefruit-felodipine interaction: effe…, Clinical pharmacology and t… (2000) | pgx | 7 | [10.1067/mcp.2000.110774](https://doi.org/10.1067/mcp.2000.110774) | [11103749](https://www.ncbi.nlm.nih.gov/pubmed/11103749) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Bailey_2003.pdf` | Bailey DG et al., Bergamottin, lime juice, and red wine a…, Clinical pharmacology and t… (2003) | pgx | 7 | [10.1016/S0009-9236(03)00051-1](https://doi.org/10.1016/S0009-9236(03)00051-1) | [12811362](https://www.ncbi.nlm.nih.gov/pubmed/12811362) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Fliszár-Nyúl_2020.pdf` | Fliszár-Nyúl E et al., Inhibitory effects of polyphenols and t…, Biomedicine & pharmacothera… (2020) | pgx | 7 | [10.1016/j.biopha.2020.110732](https://doi.org/10.1016/j.biopha.2020.110732) | [32942157](https://www.ncbi.nlm.nih.gov/pubmed/32942157) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Fuhr_2023.pdf` | Fuhr LM et al., Physiologically Based Pharmacokinetic M…, Clinical pharmacology and t… (2023) | pgx | 7 | [10.1002/cpt.2968](https://doi.org/10.1002/cpt.2968) | [37307228](https://www.ncbi.nlm.nih.gov/pubmed/37307228) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Malhotra_2001.pdf` | Malhotra S et al., Seville orange juice-felodipine interac…, Clinical pharmacology and t… (2001) | pgx | 7 | [10.1067/mcp.2001.113185](https://doi.org/10.1067/mcp.2001.113185) | [11180034](https://www.ncbi.nlm.nih.gov/pubmed/11180034) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Paine_2005.pdf` | Paine MF et al., Two major grapefruit juice components d…, The Journal of pharmacology… (2005) | pgx | 7 | [10.1124/jpet.104.076836](https://doi.org/10.1124/jpet.104.076836) | [15485894](https://www.ncbi.nlm.nih.gov/pubmed/15485894) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Pawar_2026.pdf` | Pawar SD et al., Cytochrome P450 2D6 (CYP2D6) Inhibition…, ACS pharmacology & translat… (2026) | pgx | 7 | [10.1021/acsptsci.5c00682](https://doi.org/10.1021/acsptsci.5c00682) | [41852638](https://www.ncbi.nlm.nih.gov/pubmed/41852638) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Schwarz_2006.pdf` | Schwarz UI et al., Impact of citrus soft drinks relative t…, British journal of clinical… (2006) | pgx | 7 | [10.1111/j.1365-2125.2005.02519.x](https://doi.org/10.1111/j.1365-2125.2005.02519.x) | [16995870](https://www.ncbi.nlm.nih.gov/pubmed/16995870) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Strauch_2009.pdf` | Strauch K et al., Dose-response relationship for the phar…, Food and chemical toxicolog… (2009) | pgx | 7 | [10.1016/j.fct.2009.05.004](https://doi.org/10.1016/j.fct.2009.05.004) | [19445995](https://www.ncbi.nlm.nih.gov/pubmed/19445995) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Mammen_2005.pdf` | Mammen JS et al., Coumarins are competitive inhibitors of…, Pharmacogenetics and genomi… (2005) | pgx | 5 | [10.1097/01213011-200503000-00007](https://doi.org/10.1097/01213011-200503000-00007) | [15861043](https://www.ncbi.nlm.nih.gov/pubmed/15861043) | metadata signals extractable PGX data (CYP1B1) |

<sub>queue written 2026-12-06 16:36 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Akiyoshi_2022 | not_relevant | 0 | 0 | Reports in vitro CYP2C9 inhibition kinetics of bergamottin, not effects of a gene variant, genotype, or phenotype on a PK/PD parameter. |
| popPK | Azietaku_2017 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for bergamottin. |
| popPK | Bailey_2000 | irrelevant | 0 | 0 | Bergamottin is discussed as an in vitro CYP3A4 inhibitor, with no numeric toxicokinetic values shown. |
| PGx | Bailey_2000 | not_relevant | 0 | 0 | The study examines grapefruit compounds’ CYP3A4 inhibition and effects on felodipine, but reports no gene variant, genotype, or phenotype effect on bergamottin’s PK or PD. |
| popPK | Bailey_2003 | irrelevant | 0 | 0 | Bergamottin content and in vitro inhibition are reported, but no quantitative toxicokinetic parameter for bergamottin appears. |
| PGx | Bailey_2003 | not_relevant | 0 | 0 | No gene variant, genotype, or phenotype effect on a pharmacokinetic or pharmacodynamic parameter of bergamottin is reported. |
| PGx | Bräunlich_2013 | not_relevant | 0 | 0 | The paper compares in vitro CYP3A4 inhibition by compounds but reports no gene variant, genotype, or phenotype effect on bergamottin PK/PD. |
| PGx | Diaconu_2011 | not_relevant | 0 | 0 | Discusses grapefruit-juice interactions involving bergamottin but reports no gene variant, genotype, or phenotype effect on its PK or PD. |
| PGx | Dresser_2003 | not_relevant | 0 | 0 | The text discusses bergamottin as a grapefruit-juice constituent but reports no gene variant, genotype, or phenotype effect on its PK or PD. |
| popPK | Eagling_1999 | irrelevant | 0 | 0 | Bergamottin is tested only as an inhibitor of saquinavir metabolism, not for its own toxicokinetics. |
| PGx | Eagling_1999 | not_relevant | 0 | 0 | The study tests bergamottin as an inhibitor of saquinavir metabolism but reports no gene variant, genotype, or phenotype effect on bergamottin’s PK or PD parameters. |
| PGx | Fliszár-Nyúl_2020 | not_relevant | 0 | 0 | The paper studies chemical inhibition of CYP2D6, not how a gene variant, genotype, or phenotype changes a PK/PD parameter of bergamottin. |
| popPK | Fuhr_2023 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| PGx | Fuhr_2023 | not_relevant | 0 | 0 | The paper models CYP3A4-mediated grapefruit–drug interactions, not effects of genetic variants or phenotypes on bergamottin PK/PD. |
| PGx | Fujita_2008 | not_relevant | 0 | 0 | The paper examines citrus-extract inhibition of CYP activity, not how a gene variant, genotype, or phenotype changes a bergamottin PK or PD parameter. |
| PGx | Girennavar_2007 | not_relevant | 0 | 0 | The paper measures bergamottin’s inhibition of CYP enzymes in vitro but does not report genotype-dependent effects on a PK or PD parameter. |
| PGx | Guttman_2020 | not_relevant | 0 | 0 | The paper studies grapefruit furanocoumarin inhibition of CYP3A4, not how a gene variant, genotype, or phenotype affects a PK/PD parameter of bergamottin. |
| PGx | Haarhoff_2017 | not_relevant | 0 | 0 | The study compares bergamottin inhibition across species, not effects of a gene variant, genotype, or phenotype on its PK/PD. |
| PGx | Harapu_2010 | not_relevant | 0 | 0 | The paper analyzes flavonoid components in fruit juices and reports no gene-variant effect on a pharmacokinetic or pharmacodynamic parameter of bergamottin. |
| PGx | Ishihara_2011 | not_relevant | 0 | 0 | The paper measures fruit-peel furanocoumarin content and CYP3A4 inhibitory activity, but reports no genetic variation effect on a bergamottin PK or PD parameter. |
| PGx | Kenaan_2010 | not_relevant | 0 | 0 | The paper describes an in vitro CYP2B6 inactivation assay using bergamottin, not a gene-variant effect on bergamottin’s PK or PD. |
| PGx | Koe_2014 | not_relevant | 0 | 0 | The paper measures bergamottin-induced CYP expression in vitro, not how a genetic variant, genotype, or phenotype changes a PK/PD parameter of bergamottin. |
| popPK | Lim_2005 | relevant | 8 | 0 | Bergamottin is reported as a mechanism-based inactivator, but its numeric kinetic values are not included in the evidence. |
| PGx | Lim_2005 | not_relevant | 0 | 0 | The paper reports bergamottin-mediated CYP enzyme inactivation, not an effect of a gene variant, genotype, or phenotype on its PK or PD. |
| PGx | Lin_2012 | not_relevant | 1 | 0 | An engineered CYP3A4 Q273V mutation altered bergamottin-mediated enzyme inactivation, but the paper does not report a pharmacogenomic effect on a bergamottin PK/PD parameter. |
| PGx | Liu_2021 | not_relevant | 0 | 0 | The study examines bergamottin-mediated CYP2C9 inactivation, not how a genetic variant, genotype, or phenotype affects a bergamottin PK/PD parameter. |
| popPK | Malhotra_2001 | irrelevant | 0 | 0 | Bergamottin is measured in juice, but no quantitative toxicokinetic parameter for bergamottin is reported. |
| PGx | Malhotra_2001 | not_relevant | 0 | 0 | The paper reports furocoumarin-related CYP3A4 inhibition and felodipine interactions, but no gene-variant, genotype, or phenotype effect on a PK/PD parameter of bergamottin. |
| popPK | Mertens-Talcott_2007 | irrelevant | 0 | 0 | Bergamottin is only mentioned as background; the reported IC50 values are for other citrus compounds. |
| popPK | Mohri_2001 | irrelevant | 0 | 0 | Bergamottin is a co-treatment, and the reported pharmacokinetic effect is on nifedipine, not bergamottin. |
| PGx | Negoro_2025 | not_relevant | 0 | 0 | Bergamottin is tested as a CYP3A4 inhibitor, but no gene variant, genotype, or phenotype effect on its PK or PD is reported. |
| PGx | Ohnishi_2000 | not_relevant | 0 | 0 | The paper reports in vitro effects of bergamottin on drug efflux and CYP3A4, but no gene variant, genotype, or phenotype effect on a PK or PD parameter. |
| PGx | Paine_2005 | not_relevant | 0 | 0 | The paper studies bergamottin’s time- and substrate-dependent CYP3A4 inhibition, not effects of genetic variants or phenotypes on a PK/PD parameter. |
| popPK | Pawar_2026 | irrelevant | 1 | 0 | Bergamottin is a co-treatment, while the reported pharmacokinetic changes are for amoxapine and no numeric bergamottin TK values are shown. |
| PGx | Pawar_2026 | not_relevant | 0 | 0 | The paper reports bergamottin’s CYP2D6 inhibition and its effects on amoxapine, but no gene variant, genotype, or phenotype effect on bergamottin’s PK or PD. |
| popPK | Pilla_2021 | relevant | 10 | 0 | A bergamottin PBPK model is reported, but no numeric bergamottin kinetic parameters are shown in the evidence. |
| PGx | Rossi_2020 | not_relevant | 0 | 0 | The paper reports structural and docking analyses of bergamottin–CYP3A4 interactions, not genotype-dependent effects on a pharmacokinetic or pharmacodynamic parameter. |
| PGx | Row_2006 | not_relevant | 0 | 0 | The paper studies in vitro CYP3A4 inhibition by furanocoumarins, not effects of gene variation on bergamottin pharmacokinetics or pharmacodynamics. |
| popPK | Sahi_2002 | irrelevant | 0 | 0 | The reported pharmacokinetic values are for diazepam, with no kinetic parameters for bergamottin. |
| popPK | Sakamoto_2026 | irrelevant | 1 | 0 | The reported numeric inhibition constants are for DHB, not bergamottin; no bergamottin kinetic values appear in the evidence. |
| PGx | Sakamoto_2026 | not_relevant | 0 | 0 | The study measures bergamottin inhibition of CYP3A5 in vitro, not how a CYP3A5 variant, genotype, or phenotype changes a PK/PD parameter of bergamottin. |
| popPK | Schwarz_2006 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| PGx | Schwarz_2006 | not_relevant | 0 | 0 | The paper studies citrus drinks and ciclosporin disposition, not a genetic effect on a PK/PD parameter of bergamottin. |
| PGx | Seah_2015 | not_relevant | 0 | 0 | The study measures bergamottin-induced CYP3A4 expression in cells, not a gene variant/genotype/phenotype effect on a PK or PD parameter. |
| PGx | Seki_2019 | not_relevant | 0 | 0 | The paper reports bergamottin-mediated CYP2C19 inhibition, not an effect of a gene variant, genotype, or phenotype on a PK/PD parameter. |
| PGx | Stohs_2014 | not_relevant | 0 | 0 | The study measures furanocoumarin content in bitter orange extracts and reports no pharmacogenomic effects on bergamottin pharmacokinetics or pharmacodynamics. |
| popPK | Strauch_2009 | irrelevant | 0 | 0 | Bergamottin is only measured as a grapefruit-juice component; the kinetic data concern dextromethorphan and no numeric bergamottin parameters are reported. |
| PGx | Strauch_2009 | not_relevant | 0 | 0 | The paper examines grapefruit juice dose effects on dextromethorphan metabolism, not genetic effects on bergamottin PK or PD. |
| PGx | Tassaneeyakul_2000 | not_relevant | 0 | 0 | The paper measures bergamottin inhibition of CYP enzymes in vitro but does not report effects of any gene variant, genotype, or phenotype on a PK/PD parameter of bergamottin. |
| PGx | Ueno_2021 | not_relevant | 0 | 0 | The paper measures bergamottin’s CYP3A4-inhibitory activity but reports no gene variant, genotype, or phenotype effect on a PK/PD parameter. |
| popPK | Uesawa_2005 | irrelevant | 0 | 0 | Bergamottin is only quantified as a constituent of juice; the kinetic parameters are for nifedipine, not bergamottin. |
| popPK | Uesawa_2006 | irrelevant | 1 | 9 | Bergamottin values describe UV degradation in grapefruit juice, while the rat pharmacokinetic parameters are for nifedipine. |
| popPK | Uesawa_2011 | irrelevant | 1 | 1 | Bergamottin is quantified as a grapefruit-juice CYP3A inhibitor, but no toxicokinetic parameters are reported. |
| popPK | Villalaín_2023 | irrelevant | 0 | 0 | This membrane molecular-dynamics study reports no quantitative toxicokinetic parameters for bergamottin. |
| PGx | Wang_2001 | not_relevant | 0 | 0 | Reports bergamottin’s effects on P-glycoprotein in cells, but no gene variant, genotype, or phenotype effect on a PK/PD parameter. |
| PGx | Yamaguchi_2017 | not_relevant | 0 | 0 | The paper studies CYP inhibition by bergamottin derivatives, not gene-related effects on bergamottin pharmacokinetics or pharmacodynamics. |
| PGx | Yamasaki_2020 | not_relevant | 0 | 0 | The paper examines γ-cyclodextrin’s effects on bergamottin-mediated CYP3A inhibition, not effects of a gene variant, genotype, or phenotype on a PK/PD parameter. |
| popPK | Yuan_2026 | relevant | 9 | 0 | Bergamottin is included in PBPK models, but no numeric parameter values are present in the provided evidence. |
| popPK | Zhang_2022 | irrelevant | 1 | 0 | Only atorvastatin pharmacokinetic values are reported; bergamottin is a co-exposure. |
| PGx | Zhou_2004 | not_relevant | 0 | 0 | The text mentions bergamottin modulating P-glycoprotein but reports no gene variant or genotype effect on a bergamottin PK/PD parameter. |
| PGx | Zhou_2004_2 | not_relevant | 0 | 0 | The text discusses bergamottin as a CYP3A4 inhibitor but reports no gene variant, genotype, or phenotype effect on its PK or PD parameters. |
| PGx | Zhou_2004_3 | not_relevant | 0 | 0 | The paper discusses bergamottin-mediated CYP inhibition but reports no gene variant, genotype, or phenotype effect on a PK or PD parameter. |
| PGx | Zhou_2005 | not_relevant | 0 | 0 | The text discusses bergamottin as a CYP3A4 inhibitor but reports no gene variant, genotype, or phenotype effect on its PK or PD parameters. |
| popPK | de_2008 | irrelevant | 0 | 0 | Bergamottin is a co-exposure, and the reported pharmacokinetic values are for talinolol, not bergamottin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbergamottin%5D&amp;body=Drug%3A%20bergamottin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_bergamottin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
