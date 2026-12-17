<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Enterococcus faecium&quot;}]"></div>

# Enterococcus faecium

- **generic name:** Enterococcus faecium
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14225](https://go.drugbank.com/drugs/DB14225) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Enterococcus_faecium">Wikipedia</a></small></p>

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
| 2026-12-14 23:40 | 22:06 | 0/0/0 | 0/0/0 | 0/0/0 | 673,747/26,498 | einfracz / qwen3.8-27b | 17 | 1/16 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 480 matched, 192 returned
- **screened:** 14  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_14 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Butterfield-Cowper_2021.pdf` | Butterfield-Cowper JM, A Pharmacokinetic-Pharmacodynamic Analy…, The Annals of pharmacothera… (2021) | pd | 5 | [10.1177/1060028020971216](https://doi.org/10.1177/1060028020971216) | [33147997](https://www.ncbi.nlm.nih.gov/pubmed/33147997) | metadata signals extractable PD data (PK-PD) |
| `Hall_2016.pdf` | Hall Snyder AD et al., Fosfomycin Enhances the Activity of Dap…, Antimicrobial agents and ch… (2016) | pd | 5 | [10.1128/AAC.00687-16](https://doi.org/10.1128/AAC.00687-16) | [27431211](https://www.ncbi.nlm.nih.gov/pubmed/27431211) | metadata signals extractable PD data (PharmacodynamicModel) |
| `Iqbal_2022.pdf` | Iqbal K et al., A pharmacokinetic-pharmacodynamic (PKPD…, The Journal of antimicrobia… (2022) | pd | 5 | [10.1093/jac/dkac183](https://doi.org/10.1093/jac/dkac183) | [35696407](https://www.ncbi.nlm.nih.gov/pubmed/35696407) | metadata signals extractable PD data (PKPD) |
| `Jahanbakhsh_2020.pdf` | Jahanbakhsh S et al., Impact of Daptomycin Dose Exposure Alon…, Antimicrobial agents and ch… (2020) | pd | 5 | [10.1128/AAC.02074-19](https://doi.org/10.1128/AAC.02074-19) | [32094136](https://www.ncbi.nlm.nih.gov/pubmed/32094136) | metadata signals extractable PD data (PK/PD) |
| `Luther_2014.pdf` | Luther MK et al., Activity of daptomycin or linezolid in…, Antimicrobial agents and ch… (2014) | pd | 5 | [10.1128/AAC.02790-13](https://doi.org/10.1128/AAC.02790-13) | [24867993](https://www.ncbi.nlm.nih.gov/pubmed/24867993) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Menezes_2020.pdf` | Menezes BK et al., Time-kill curves of daptomycin and Mont…, Brazilian journal of microb… (2020) | pd | 5 | [10.1007/s42770-019-00200-4](https://doi.org/10.1007/s42770-019-00200-4) | [31845296](https://www.ncbi.nlm.nih.gov/pubmed/31845296) | metadata signals extractable PD data (PK/PD) |
| `Scheerans_2015.pdf` | Scheerans C et al., Concentration-response studies and mode…, International journal of an… (2015) | pd | 5 | [10.1016/j.ijantimicag.2014.07.028](https://doi.org/10.1016/j.ijantimicag.2014.07.028) | [25455852](https://www.ncbi.nlm.nih.gov/pubmed/25455852) | metadata signals extractable PD data (sigmoid) |
| `Akins_2001.pdf` | Akins RL et al., Bactericidal activities of two daptomyc…, Antimicrobial agents and ch… (2001) | pd | 4 | [10.1128/AAC.45.2.454-459.2001](https://doi.org/10.1128/AAC.45.2.454-459.2001) | [11158740](https://www.ncbi.nlm.nih.gov/pubmed/11158740) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Cha_2004.pdf` | Cha R et al., Influence of protein binding under cont…, The Journal of antimicrobia… (2004) | pd | 4 | [10.1093/jac/dkh259](https://doi.org/10.1093/jac/dkh259) | [15150172](https://www.ncbi.nlm.nih.gov/pubmed/15150172) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Holman_1994.pdf` | Holman TR et al., Identification of the DNA-binding site…, Biochemistry (1994) | pd | 4 | [10.1021/bi00181a024](https://doi.org/10.1021/bi00181a024) | [8161518](https://www.ncbi.nlm.nih.gov/pubmed/8161518) | metadata signals extractable PD data (EC50) |
| `Lamut_2020.pdf` | Lamut A et al., Second-generation 4,5,6,7-tetrahydroben…, Future medicinal chemistry (2020) | pd | 4 | [10.4155/fmc-2019-0127](https://doi.org/10.4155/fmc-2019-0127) | [32043377](https://www.ncbi.nlm.nih.gov/pubmed/32043377) | metadata signals extractable PD data (IC50) |
| `Munckhof_2001.pdf` | Munckhof WJ et al., Post-antibiotic growth suppression of l…, The Journal of antimicrobia… (2001) | pd | 4 | [10.1093/jac/47.6.879](https://doi.org/10.1093/jac/47.6.879) | [11389123](https://www.ncbi.nlm.nih.gov/pubmed/11389123) | metadata signals extractable PD data (sigmoid) |
| `Murthy_2014.pdf` | Murthy PS et al., Fermentative recovery of lipids and pro…, Journal of food science and… (2014) | pd | 4 | [10.1007/s13197-012-0730-z](https://doi.org/10.1007/s13197-012-0730-z) | [25190843](https://www.ncbi.nlm.nih.gov/pubmed/25190843) | metadata signals extractable PD data (EC50) |
| `Zelenitsky_1999.pdf` | Zelenitsky SA et al., Synergy of an investigational glycopept…, Antimicrobial agents and ch… (1999) | pd | 4 | [10.1128/AAC.43.3.592](https://doi.org/10.1128/AAC.43.3.592) | [10049272](https://www.ncbi.nlm.nih.gov/pubmed/10049272) | metadata signals extractable PD data (pharmacodynamicmodel) |

<sub>queue written 2026-12-14 23:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbott_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug fosfomycin, not for Enterococcus faecium, which is the bacterial pathogen being treated. |
| popPK | Abdeen_2018 | irrelevant | 0 | 0 | The paper reports in-vitro antibacterial activity (EC50) of GroEL/ES inhibitors against Enterococcus faecium, not pharmacokinetic parameters for a drug. |
| popPK | Abutaleb_2026 | irrelevant | 0 | 0 | The paper is a microbiology/antimicrobial efficacy study on a bacterial enzyme inhibitor, not a pharmacokinetic study of the drug enterococcus_faecium. |
| popPK | Aeschlimann_1998 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic analysis of quinupristin-dalfopristin against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| PGx | Agius_2021 | not_relevant | 0 | 0 | The paper describes the genome of a novel bacterial species (Enterococcus lacertideformus) and its pathogenicity, not the pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Akins_2001 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic assessment of daptomycin's bactericidal activity against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Akins_2006 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of the drug daptomycin, not enterococcus_faecium (which is the pathogen being treated). |
| popPK | Alieva_2018 | irrelevant | 0 | 0 | The study is an in vitro dynamic model of antibiotic resistance in Enterococcus faecium, not a pharmacokinetic study of the organism as a drug. |
| popPK | Alshememry_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Tedizolid Phosphate (an antibiotic) in rabbits, not the pharmacokinetics of the bacterium Enterococcus faecium. |
| popPK | Anuța_2025 | irrelevant | 0 | 0 | The paper describes a buccal drug delivery system for ibuprofen and its antimicrobial activity against Enterococcus faecium, but does not report pharmacokinetic parameters for Enterococcus faecium itself. |
| PGx | Appelbaum_2004 | not_relevant | 0 | 0 | The paper discusses bacterial resistance mechanisms (vancomycin resistance in S. aureus and E. faecium) and does not report human pharmacogenomic effects on PK or PD parameters. |
| popPK | Baden_2001 | irrelevant | 0 | 0 | The paper studies the persistence of bacterial colonization (Enterococcus faecium) in patients, not the pharmacokinetics of a drug. |
| PGx | Baryakova_2020 | not_relevant | 0 | 0 | The paper reports protein engineering of a lysin enzyme to improve its catalytic activity and stability, not a pharmacogenomic effect of a human gene variant on the PK or PD of a drug. |
| PGx | Bayjanov_2019 | not_relevant | 0 | 0 | The paper describes the genome dynamics of Enterococcus faecium colonization and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Belley_2017 | irrelevant | 0 | 0 | The study models the pharmacokinetics of the drugs oritavancin and daptomycin, not the pathogen Enterococcus faecium. |
| popPK | Belley_2018 | irrelevant | 0 | 0 | The study is an in vitro PK/PD model of antibiotics (oritavancin/daptomycin) against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Benek_2024 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial susceptibility study of a mushroom extract against bacteria, not a pharmacokinetic study of the drug enterococcus_faecium. |
| popPK | Berditsch_2019 | irrelevant | 0 | 0 | The paper studies the antibacterial activity of peptides against Enterococcus faecium, not the pharmacokinetics of Enterococcus faecium as a drug. |
| popPK | Boak_2007 | irrelevant | 0 | 0 | The study is an in vitro PK/PD simulation of linezolid against bacteria, not a pharmacokinetic study of enterococcus_faecium as a drug. |
| popPK | Brennen_1998 | irrelevant | 0 | 0 | The paper is an epidemiological study of Enterococcus faecium colonization and does not report any pharmacokinetic parameters. |
| popPK | Brown_2012 | irrelevant | 0 | 0 | The study is a clinical registry of daptomycin efficacy in patients with Enterococcus faecium infections, not a pharmacokinetic study of Enterococcus faecium. |
| popPK | Bucheli_2014 | irrelevant | 0 | 0 | The paper is an epidemiological study of Enterococcus faecium infections in transplant recipients, not a pharmacokinetic study of a drug. |
| PGx | Bukharin_2010 | not_relevant | 0 | 0 | The paper describes the genetic diversity of Enterococcus faecium strains using multilocus sequence typing and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Butterfield-Cowper_2021 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of the drug daptomycin, not enterococcus_faecium, which is the pathogen being treated. |
| popPK | Caballero_2017 | irrelevant | 0 | 0 | The paper is a microbiology study on colonization resistance in mice, not a pharmacokinetic study of a drug. |
| popPK | Cairns_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug daptomycin, not for Enterococcus faecium (which is the pathogen being treated). |
| popPK | Casapao_2013 | irrelevant | 0 | 0 | The paper is a clinical outcome study of daptomycin treatment for enterococcal infections and does not report pharmacokinetic parameters for enterococcus_faecium (which is a pathogen, not a drug). |
| popPK | Cavallazzi_2023 | irrelevant | 0 | 0 | The paper is a review of chemically engineered peptides for treating bacterial infections, not a pharmacokinetic study of the drug Enterococcus faecium. |
| popPK | Cern_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug mupirocin (specifically Nano-mupirocin), not the bacterium Enterococcus faecium, which is only mentioned as a target pathogen. |
| popPK | Cha_2004 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic assessment of daptomycin's bactericidal activity against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Chant_1995 | irrelevant | 0 | 0 | The paper is a review of quinupristin/dalfopristin (an antibiotic), not a pharmacokinetic study of Enterococcus faecium (a bacterium) as a drug. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug eravacycline, not for the pathogen Enterococcus faecium. |
| popPK | Cheng_2014 | irrelevant | 0 | 0 | The paper is a clinical case series regarding the decolonization of a bacterial infection (Enterococcus faecium) and does not report pharmacokinetic parameters for a drug. |
| PGx | Chilambi_2020 | not_relevant | 0 | 0 | The paper describes the evolution of bacterial resistance and adaptation in Enterococcus faecium, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Chuang_2018 | irrelevant | 0 | 0 | The study measures bacterial clearance rates (pharmacodynamics) of Enterococcus faecium, not the pharmacokinetic parameters of the drug itself. |
| popPK | Cont_2024 | irrelevant | 0 | 0 | The study investigates the effect of heparin on antimicrobial activity against Enterococcus faecium in vitro, not the pharmacokinetics of the bacterium itself. |
| popPK | Cremaschi_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug linezolid, not for the pathogen Enterococcus faecium. |
| popPK | Dean_2026 | irrelevant | 0 | 0 | The study is an in vitro evaluation of microbial transfer to catheters, not a pharmacokinetic study of the drug Enterococcus faecium. |
| popPK | Delgado_2000 | irrelevant | 0 | 0 | The paper is a review of quinupristin-dalfopristin pharmacokinetics and activity, not a study of enterococcus_faecium as a drug. |
| popPK | Drusano_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug evernimicin, not Enterococcus faecium, which is only a target pathogen for susceptibility testing. |
| popPK | Erwin_1997 | irrelevant | 0 | 0 | The paper reports in vitro antimicrobial activity (MICs) of a cephalosporin against bacteria, not pharmacokinetic parameters for the drug enterococcus_faecium. |
| popPK | Gille_2003 | irrelevant | 0 | 0 | The paper is a genomic and evolutionary study of proteasome sequences in various organisms, including Enterococcus faecium, and contains no pharmacokinetic data. |
| popPK | Graham_2002 | irrelevant | 0 | 0 | The paper is a case report on the treatment of an infection with Enterococcus faecium using linezolid, not a pharmacokinetic study of Enterococcus faecium itself. |
| popPK | Griswold_1996 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of the drug quinupristin-dalfopristin, not the organism Enterococcus faecium, which is only mentioned as a target pathogen. |
| popPK | Grospiron_2026 | irrelevant | 0 | 0 | The paper is a study on the effects of in-ovo probiotics (including E. faecium) on broiler chicken growth and meat quality, not a pharmacokinetic study of the drug enterococcus_faecium. |
| popPK | Hall_2012 | irrelevant | 0 | 0 | The study is an in vitro PK/PD model evaluating the efficacy of daptomycin and linezolid against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Hall_2014 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic simulation of daptomycin and ceftriaxone against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Hall_2016 | irrelevant | 0 | 0 | The study is an in vitro PK/PD model of daptomycin and fosfomycin against Enterococcus faecium, not a pharmacokinetic study of enterococcus_faecium as a drug. |
| popPK | Hershberger_2000 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamics of fluoroquinolone antibiotics (clinafloxacin, trovafloxacin, etc.) against Enterococcus faecium, rather than the pharmacokinetics of Enterococcus faecium itself. |
| popPK | Hoehn_2006 | irrelevant | 0 | 0 | The paper is a clinical case report on the treatment of an Enterococcus faecium infection with linezolid, not a pharmacokinetic study of Enterococcus faecium itself. |
| popPK | Holman_1994 | irrelevant | 0 | 0 | The paper describes in vitro molecular biology experiments regarding DNA binding of a regulatory protein in Enterococcus faecium, not pharmacokinetic parameters. |
| popPK | Huen_2009 | irrelevant | 0 | 0 | The paper is a case report on the treatment of Enterococcus faecium infection with daptomycin, not a pharmacokinetic study of Enterococcus faecium itself. |
| popPK | Iqbal_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug tedizolid against Enterococcus faecium, not the pharmacokinetics of Enterococcus faecium itself. |
| popPK | Jalali_2024 | irrelevant | 0 | 0 | The paper is a clinical case report on the treatment of an Enterococcus faecium infection with oritavancin, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| PGx | Kampf_1999 | not_relevant | 0 | 0 | The paper investigates the bactericidal efficacy of hand disinfectants against bacterial isolates, not the pharmacokinetics or pharmacodynamics of a drug in a human host influenced by host genetics. |
| popPK | Kawano_2020 | irrelevant | 0 | 0 | The paper is a review on antimicrobial peptides for ESKAPE pathogens and does not report pharmacokinetic parameters for enterococcus_faecium (which is a bacterium, not a drug). |
| popPK | Kidd_2018 | irrelevant | 0 | 0 | The study reports pharmacodynamic parameters (fAUC/MIC ratios) for the drug daptomycin against Enterococcus faecium, not the pharmacokinetic parameters of Enterococcus faecium itself. |
| popPK | Kohinke_2017 | irrelevant | 0 | 0 | The paper is a review of daptomycin treatment for Enterococcus faecium infections, not a pharmacokinetic study of the bacterium itself. |
| popPK | Koulenti_2020 | irrelevant | 0 | 0 | The paper is a review of emerging antibiotics for treating Enterococcus faecium infections, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Le_2010 | irrelevant | 0 | 0 | The paper is a clinical case report on the treatment of Enterococcus faecium meningitis with daptomycin, not a pharmacokinetic study of Enterococcus faecium itself. |
| popPK | Lee_2019_2 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of the drug eravacycline, not the organism Enterococcus faecium, which is only mentioned as a target pathogen. |
| popPK | Lee_2019_3 | irrelevant | 0 | 0 | The paper is a review of nanoparticles for treating infections caused by Enterococcus faecium, not a pharmacokinetic study of the bacterium itself as a drug. |
| popPK | Lee_2020 | irrelevant | 0 | 0 | The paper is a review of clinical outcomes for treating Enterococcus faecium infections with linezolid and daptomycin, not a pharmacokinetic study of Enterococcus faecium itself. |
| popPK | Leendertse_2008 | irrelevant | 0 | 0 | The paper is an immunological study on host defense mechanisms (TLR2/MyD88 signaling) in mice infected with Enterococcus faecium, not a pharmacokinetic study of the drug Enterococcus faecium. |
| popPK | Leendertse_2009 | irrelevant | 0 | 0 | The paper is an immunology study investigating the role of neutrophils in bacterial clearance, not a pharmacokinetic study of a drug. |
| popPK | Leendertse_2009_2 | irrelevant | 0 | 0 | The study investigates the immunological impact of Enterococcus faecium colonization on peritonitis outcomes in mice, not the pharmacokinetics of a drug. |
| popPK | Leendertse_2010 | irrelevant | 0 | 0 | The study investigates the immunological role of the complement system in clearing an *Enterococcus faecium* infection, not the pharmacokinetics of a drug. |
| popPK | Len_2014 | irrelevant | 0 | 0 | The study evaluates the safety and efficacy of daptomycin for treating Enterococcus faecium infections, not the pharmacokinetics of Enterococcus faecium itself. |
| popPK | Limayem_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the bactericidal effects of silver nanoparticles on Enterococcus faecium biofilms and does not report pharmacokinetic parameters for the drug. |
| popPK | Lister_2016 | irrelevant | 0 | 0 | The paper studies the clearance of bacterial carriage (infection/colonization) in infants, not the pharmacokinetics of a drug. |
| popPK | Luther_2014 | irrelevant | 0 | 0 | no_text gate: only 278 chars of text extracted (&lt; 400) |
| popPK | López-Rojas_2017 | irrelevant | 0 | 0 | The study is an in-vitro antimicrobial susceptibility assay (MIC/MBC) for a disinfectant, not a pharmacokinetic study of Enterococcus faecium. |
| popPK | Marino_2022 | irrelevant | 0 | 0 | The paper is a review of fosfomycin pharmacokinetics for treating prostatitis, where Enterococcus faecium is the pathogen, not the subject drug. |
| popPK | McCarthy_2021 | irrelevant | 0 | 0 | The paper is a review of the pharmacokinetics of lefamulin, not enterococcus faecium, which is only mentioned as a pathogen treated by the drug. |
| popPK | McEllistrem_2022 | irrelevant | 0 | 0 | The paper is a clinical case report and microbiological study regarding Enterococcus faecium infection and resistance, not a pharmacokinetic study of a drug. |
| popPK | Mehta_1977 | irrelevant | 0 | 0 | The paper describes a microbiological assay method for folates using *Streptococcus faecium* as a biological reagent, not a pharmacokinetic study of *Enterococcus faecium* as a drug. |
| PGx | Mello_2020 | not_relevant | 0 | 0 | The paper describes a bacterial gene mutation affecting antibiotic susceptibility (MIC), which is a microbiological parameter, not a human pharmacokinetic or pharmacodynamic parameter. |
| popPK | Melvin_2016 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and antiviral activity of a peptide against Pseudomonas aeruginosa and RSV, with no pharmacokinetic data for Enterococcus faecium. |
| popPK | Menezes_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of the drug daptomycin, not Enterococcus faecium, which is the pathogen being treated. |
| popPK | Messina_2018 | irrelevant | 0 | 0 | The paper is a clinical microbiology study on recurrent bloodstream infections and genomic characterization, not a pharmacokinetic study of the drug enterococcus_faecium. |
| popPK | Mulder_2025 | irrelevant | 0 | 0 | The paper is a survey on infection control policies for Enterococcus faecium and contains no pharmacokinetic data. |
| popPK | Munckhof_2001 | irrelevant | 0 | 0 | The study investigates the in vitro post-antibiotic effect of linezolid on Enterococcus faecium, not the pharmacokinetics of the drug itself. |
| popPK | Murthy_2014 | irrelevant | 0 | 0 | The paper is a food science study on fermentation of fish waste using Enterococcus faecium as a starter culture, not a pharmacokinetic study of the organism as a drug. |
| popPK | Nakakura_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters (AUC, trough) for the drug vancomycin, not for Enterococcus faecium, which is the pathogen being treated. |
| popPK | Odenholt_2003 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic investigation of teicoplanin against bacteria, not a pharmacokinetic study of enterococcus_faecium as a drug. |
| popPK | Paladino_2002 | irrelevant | 0 | 0 | The paper is a review of linezolid (the drug), not enterococcus faecium (the pathogen), and does not report PK parameters for the pathogen. |
| popPK | Pastel_1986 | irrelevant | 0 | 0 | The paper is a review of imipenem-cilastatin, and Enterococcus faecium is mentioned only as a resistant organism, not as the subject drug for PK analysis. |
| popPK | Pereira_2018 | irrelevant | 0 | 0 | The paper is an in-vitro study of the antimicrobial activity of etodolac against Enterococcus faecium, not a pharmacokinetic study of the bacterium itself. |
| popPK | Pletzer_2018 | irrelevant | 0 | 0 | The study focuses on the efficacy of antibiotic and peptide combinations in treating bacterial infections, not the pharmacokinetics of the drug enterococcus_faecium. |
| popPK | Qureshi_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetics for fluconazole and meropenem, not for Enterococcus faecium, which is only mentioned as a contaminant organism. |
| popPK | Rao_2020 | irrelevant | 0 | 0 | The paper is a review of linezolid pharmacokinetics, not enterococcus_faecium, which is only mentioned as a pathogen treated by the drug. |
| popPK | Safdar_2004 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug daptomycin, not for Enterococcus faecium, which is the bacterial pathogen used in the infection model. |
| popPK | Santimaleeworagun_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug linezolid for treating Enterococcus faecium infections, not the pharmacokinetics of Enterococcus faecium itself. |
| popPK | Scheerans_2015 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic (PD) analysis of linezolid against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Schutt_2009 | irrelevant | 0 | 0 | The paper is a clinical case report regarding the treatment of an Enterococcus faecium infection, not a pharmacokinetic study of the bacterium itself. |
| popPK | Schwenger_2002 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of the drug quinupristin/dalfopristin, not the pharmacokinetics of the bacterium Enterococcus faecium. |
| popPK | Sengupta_2021 | irrelevant | 0 | 0 | The paper is a microbiological study on antimicrobial susceptibility and biofilm production of Enterococcus faecium isolates, not a pharmacokinetic study. |
| popPK | Sengupta_2023 | irrelevant | 0 | 0 | The paper is a microbiological study on antibiotic resistance prevalence and does not contain any pharmacokinetic data for enterococcus_faecium. |
| popPK | Sevillano_2010 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic simulation of the antibiotic tigecycline against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Shukla_2016 | irrelevant | 0 | 0 | The study is a clinical outcome analysis of daptomycin treatment for Enterococcus faecium bacteremia and does not report pharmacokinetic parameters for the drug or the organism. |
| popPK | Simar_2025 | irrelevant | 0 | 0 | The paper is a clinical and genomic study of Enterococcus faecium bacteremia, not a pharmacokinetic study of a drug. |
| popPK | Singhania_2020 | irrelevant | 0 | 0 | The paper is a case report on linezolid toxicity in a human patient, not a pharmacokinetic study of Enterococcus faecium. |
| popPK | Smith_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the drug linezolid, not for Enterococcus faecium (which is the pathogen being treated). |
| popPK | Smith_2015 | irrelevant | 0 | 0 | The study is an in vitro PK/PD simulation of antibiotic combinations (daptomycin, beta-lactams) against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Song_2019 | irrelevant | 0 | 0 | The study models the pharmacokinetics of the drug meropenem, not Enterococcus faecium, which is only a target pathogen. |
| popPK | Song_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not enterococcus_faecium (which is the pathogen being treated). |
| popPK | Stearne_2001 | irrelevant | 0 | 0 | The study is an in-vitro time-kill assay assessing the antimicrobial activity of trovafloxacin against bacteria, not a pharmacokinetic study of enterococcus faecium. |
| popPK | Steed_2011 | irrelevant | 0 | 0 | The study is an in vitro PK/PD model of daptomycin against Enterococcus faecium, not a pharmacokinetic study of enterococcus_faecium as a drug. |
| popPK | Stein_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linezolid, not enterococcus faecium, which is only used as a test organism for susceptibility. |
| popPK | Storck_2020 | irrelevant | 0 | 0 | The paper studies a synthetic antimicrobial peptide (Pep19-4LF) and its activity against bacteria, not the pharmacokinetics of the drug enterococcus_faecium (which is a bacterial species, not a drug). |
| PGx | Storck_2020 | not_relevant | 0 | 0 | The paper describes the design and testing of a synthetic antimicrobial peptide against bacteria, with no mention of human gene variants or pharmacogenomics. |
| popPK | Su_1998 | irrelevant | 0 | 0 | The study investigates bacterial adherence and clearance of Enterococcus faecium (a pathogen) from biomaterials, not the pharmacokinetics of a drug named enterococcus_faecium. |
| popPK | Tochikura_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug vancomycin, not for Enterococcus faecium, which is the pathogen being treated. |
| PGx | Tran_2013 | not_relevant | 0 | 0 | The paper describes bacterial resistance mechanisms (genetic mutations in E. faecium) to daptomycin, not human pharmacogenomics affecting drug PK or PD. |
| popPK | Tunca-Pinarli_2023 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity of a plant extract against Enterococcus faecium, not the pharmacokinetics of the drug Enterococcus faecium. |
| popPK | Ubeda_2013 | irrelevant | 0 | 0 | The paper is a microbiology study on the elimination of Enterococcus faecium colonization by gut microbiota, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Upert_2021 | irrelevant | 0 | 0 | The paper is a review of peptide antibiotics and does not report pharmacokinetic parameters for enterococcus_faecium. |
| popPK | Urakami_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the antibiotics ampicillin and piperacillin used to treat an Enterococcus faecium infection, not for Enterococcus faecium itself. |
| popPK | Van_2017 | irrelevant | 0 | 0 | The paper is a commentary on the evolution of antibiotic resistance in Enterococcus faecium and does not report any pharmacokinetic parameters for a drug. |
| PGx | Vanhaecke_2008 | not_relevant | 0 | 0 | The paper investigates the metabolic transformation of a dietary carcinogen (PhIP) by Enterococcus faecium, not the pharmacokinetics or pharmacodynamics of a drug influenced by human genetic variants. |
| popPK | Vijayakrishnan_2012 | irrelevant | 0 | 0 | The paper is a clinical case report of an infection caused by Enterococcus durans, not a pharmacokinetic study of the drug Enterococcus faecium. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antibacterial activity of compounds against Enterococcus faecium, not the pharmacokinetics of a drug. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper investigates the pathogenicity of bacterial genotypes in a colitis model, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Wang_2022_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug daptomycin, not for Enterococcus faecium, which is the pathogen being treated. |
| popPK | Warawa_2022 | irrelevant | 0 | 0 | The paper describes a preclinical mouse model for Pseudomonas aeruginosa infection and does not report pharmacokinetic parameters for Enterococcus faecium. |
| popPK | Wei_2020 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the drug daptomycin against the pathogen Enterococcus faecium, not the pharmacokinetics of Enterococcus faecium itself. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug linezolid, not for the bacterium Enterococcus faecium, which is only used as a target pathogen for PK/PD analysis. |
| popPK | Wiederhold_2005 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic model assessing the antibacterial activity of linezolid and vancomycin against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |
| popPK | Xiao_2024 | irrelevant | 0 | 0 | The paper evaluates the safety and probiotic properties of the bacterium Enterococcus faecium B13, not the pharmacokinetics of a drug. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a clinical study on COVID-19 treatment outcomes and infection risks, where Enterococcus faecium is mentioned only as a detected pathogen, not as a drug subject to pharmacokinetic analysis. |
| popPK | Yamaguchi_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug teicoplanin, not for the pathogen Enterococcus faecium. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The paper is a review of animal infection models for ESKAPE pathogens and does not report pharmacokinetic parameters for enterococcus_faecium. |
| popPK | Zelenitsky_1999 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic model of antibiotics against Enterococcus faecium, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug vancomycin in patients with Enterococcus faecium infections, not the pharmacokinetics of Enterococcus faecium itself. |
| popPK | Zinner_1998 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic assessment of antibiotic activity against Enterococcus faecium, not a pharmacokinetic study of the organism as a drug. |
| popPK | Zinner_2008 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic simulation of linezolid and doxycycline against Enterococcus faecium, not a pharmacokinetic study of Enterococcus faecium as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Benterococcus_faecium%5D&amp;body=Drug%3A%20enterococcus_faecium%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_enterococcus_faecium%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
